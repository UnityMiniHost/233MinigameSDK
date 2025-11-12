#if TUANJIE_2022_3_OR_NEWER

using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Security;
using System.Text;
using System.Threading.Tasks;
using ersansan.editor;
using UnityEditor;
using UnityEngine;

namespace ersansan.UosCdn
{
    [InitializeOnLoad]
    internal class ServerCertificateSetup
    {
        static ServerCertificateSetup()
        {
#if !UNITY_2018_1_OR_NEWER
            ServicePointManager.ServerCertificateValidationCallback +=
                (sender, cert, chain, error) =>
            {
                if (cert.GetCertHashString() == "272A7463FBA1AA1C86481A14AB8F241DB4B80A6F")
                {
                    return true;
                }
                else
                {
                    return error == SslPolicyErrors.None;
                }
            };
#endif
        }
    }


    internal class Util
    {
        internal static int MaxThreadCount = 5;

        public static List<string> ignoreFiles = new List<string>()
        {
            ".DS_Store"
        };

        internal static HttpWebRequest GetHttpWebRequest4UOSThreaded(string uosAuthorizationToken, string url, string method, string requestBody = null)
        {
            ServicePointManager.Expect100Continue = false;
            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(url);
            request.Proxy = null;

            request.Headers.Add("Authorization", "Basic " + uosAuthorizationToken);
            request.ContentType = "application/json";
            request.Method = method;
            request.Timeout = 200000;

            if (requestBody != null)
            {
                UTF8Encoding encoding = new UTF8Encoding();
                byte[] bodyByte = encoding.GetBytes(requestBody);
                request.ContentLength = bodyByte.Length;

                Stream newStream = request.GetRequestStream();
                newStream.Write(bodyByte, 0, bodyByte.Length);
                newStream.Close();
            }

            return request;
        }

        private static bool WangsuUploadFilesThreading(string uosAuthorizationToken, string uosAppId, string bucketUuid, Dictionary<string, EntryInfo> toBeUploads)
        {
            var allSuccess = true;
            int i = 0, a = 0;
            float total = toBeUploads.Count;
            Task<bool>[] taskArray = new Task<bool>[MaxThreadCount];
            foreach (var info in toBeUploads)
            {
                EditorUtility.DisplayProgressBar("UOS CDN data uploading", "Uploading entries: " + (a++) + "/" + total, a / total);

                i = i % MaxThreadCount;
                if (taskArray[i] != null)
                {
                    i = Task.WaitAny(taskArray);
                    if (i == -1)
                        continue;
                    allSuccess = allSuccess && taskArray[i].Result;
                }

                taskArray[i++] = Task<bool>.Factory.StartNew(() =>
                {

                    if (!WangsuUtils.uploadMulti(uosAuthorizationToken, bucketUuid, info.Value))
                    {
                        Debug.LogError("Asset " + info.Value.full_path + " upload failed. Please try again after all upload finished.");
                        return false;
                    }

                    if (!Entry.CreateEntry(uosAuthorizationToken, uosAppId, bucketUuid, info.Value))
                    {
                        Debug.LogError("Failed creating entry " + info.Value.full_path + ". Please try again after all upload finished.");
                        return false;
                    }

                    return true;
                });
            }

            for (int j =0; j< MaxThreadCount; j++) 
            {
                if (taskArray[j] != null)
                {
                    taskArray[j].Wait();
                    allSuccess = allSuccess && taskArray[j].Result;
                }
            }

            EditorUtility.ClearProgressBar();
            return allSuccess;
        }
        internal static bool UploadFiles(string uosAuthorizationToken, string uosAppId, string bucketUuid, Dictionary<string, EntryInfo> toBeUploads)
        {
            return WangsuUploadFilesThreading(uosAuthorizationToken, uosAppId, bucketUuid, toBeUploads);
        }

        private static bool WangsuUpdateFilesThreading(string uosAuthorizationToken, string uosAppId, string bucketUuid, Dictionary<string, EntryInfo> toBeUpdates)
        {
            var allSuccess = true;

            int i =0,a = 0;
            float total = toBeUpdates.Count;
            Task<bool>[] taskArray = new Task<bool>[MaxThreadCount];
            foreach (var info in toBeUpdates)
            {
                EditorUtility.DisplayProgressBar("UOS CDN data uploading", "Uploading entries: " + (a++) + "/" + total, a / total);

                i = i % MaxThreadCount;
                if (taskArray[i] != null)
                {
                    i = Task.WaitAny(taskArray);
                    if (i == -1)
                        continue;

                    allSuccess = allSuccess && taskArray[i].Result;
                }

                taskArray[i++] = Task<bool>.Factory.StartNew(() =>
                {
                    if (!WangsuUtils.uploadMulti(uosAuthorizationToken, bucketUuid, info.Value))
                    {
                        Debug.LogError("Asset " + info.Value.full_path + " upload failed. Please try again after all upload finished.");
                        return false;
                    }

                    if (!Entry.UpdateEntry(uosAuthorizationToken, uosAppId, bucketUuid, info.Key, info.Value))
                    {
                        Debug.LogError("Failed updating entry " + info.Value.full_path + ". Please try again after all upload finished.");
                        return false;
                    }

                    return true;
                });
            }

            for (int j = 0; j < MaxThreadCount; j++)
            {
                if (taskArray[j] != null)
                {
                    taskArray[j].Wait();
                    allSuccess = allSuccess && taskArray[j].Result;
                }
            }

            EditorUtility.ClearProgressBar();
            return allSuccess;
        }

        internal static bool UpdateFiles(string uosAuthorizationToken, string uosAppId, string bucketUuid, Dictionary<string, EntryInfo> toBeUpdates)
        {
            return WangsuUpdateFilesThreading(uosAuthorizationToken, uosAppId, bucketUuid, toBeUpdates);
        }

        public static string GetFileMD5(string path)
        {
            using (FileStream fs = new FileStream(path, FileMode.Open))
            {
                System.Security.Cryptography.MD5 md5 = new System.Security.Cryptography.MD5CryptoServiceProvider();
                byte[] retVal = md5.ComputeHash(fs);

                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < retVal.Length; i++)
                {
                    sb.Append(retVal[i].ToString("x2"));
                }
                return sb.ToString();
            }
        }

#if UNITY_WEBGL && TUANJIE_2022_3_OR_NEWER

        public static string AppendHash128ToFileNameIfNeeded(string fullPath, string hash)
        {
            if (fullPath.StartsWith(Path.GetFullPath(ASBuildConstants.k_SceneABPath)) ||
                fullPath.StartsWith(Path.GetFullPath(ASBuildConstants.k_TextureABPath)) ||
                fullPath.StartsWith(Path.GetFullPath(ASBuildConstants.k_FontABPath)) ||
                fullPath.StartsWith(Path.GetFullPath(ASBuildConstants.k_AudioABPath)) ||
                fullPath.StartsWith(Path.GetFullPath(ASBuildConstants.k_CloudABPath)))
                return Path.GetFileNameWithoutExtension(fullPath) + "_" + hash + Path.GetExtension(fullPath);


            return Path.GetFileName(fullPath);
        }
#endif // UNITY_WEBGL && ( TUANJIE_2022_3_OR_NEWER)

        internal static Hash128 GetFileHash128(string fullPath) 
        {
            if (!File.Exists(fullPath))
                return new Hash128();

            byte[] data = File.ReadAllBytes(fullPath);
            return Hash128.Compute(data);
        }

        public static Dictionary<string, EntryInfo> getLocalFiles(string rootPath, string uosAppId)
        {
            Dictionary<string, EntryInfo> localFiles = new Dictionary<string, EntryInfo>();
            DirectoryInfo root = new DirectoryInfo(rootPath);
            rootPath = root.FullName.Replace("\\", "/");
            FileInfo[] files = root.GetFiles("*", SearchOption.AllDirectories);
            foreach (FileInfo file in files)
            {
                string fullPath = file.FullName.Replace("\\", "/");
                string path = getRelativePath(rootPath, fullPath);
                long size = file.Length;
                string contentType = MimeMapping.GetContentTypeFromExtension(path);
                string hash = Util.getFileHash(file.FullName);

                if (ignoreFiles.Contains(file.Name))
                {
                    continue;
                }

                if (rootPath.Contains("Assets/StreamingAssets"))
                {
                    path = "StreamingAssets/" + path;
                }

                EntryInfo entry = new EntryInfo(fullPath, path, hash, size, contentType, uosAppId);
                localFiles.Add(path, entry);
            }

            return localFiles;
        }

        public static string getRelativePath(string rootPath, string fullName)
        {
            return fullName.StartsWith(rootPath, StringComparison.Ordinal) ? fullName.Substring(rootPath.Length + 1) : "";
        }

        public static string getFileHash(string path)
        {
            using (FileStream fs = new FileStream(path, FileMode.Open))
            {
                System.Security.Cryptography.MD5 md5 = new System.Security.Cryptography.MD5CryptoServiceProvider();
                byte[] retVal = md5.ComputeHash(fs);

                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < retVal.Length; i++)
                {
                    sb.Append(retVal[i].ToString("x2"));
                }

                return sb.ToString();
            }
        }
    }
}

#endif  //   TUANJIE_2022_3_OR_NEWER, Auto generated by AddMacroForInstantGameFiles.exe
