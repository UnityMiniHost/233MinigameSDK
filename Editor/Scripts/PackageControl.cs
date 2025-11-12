#if TUANJIE_1_5_OR_NEWER
using UnityEditor;
using UnityEditor.PackageManager;
using UnityEditor.PackageManager.Requests;
using UnityEngine;
using System.IO;
using System.Text.RegularExpressions;

namespace ersansan.editor
{
    public class PackageControl
    {
        private static ListRequest _request;
        private const string PackageName = "cn.tuanjie.minigame.host";

        [InitializeOnLoadMethod]
        static void CheckPackage()
        {
            _request = Client.List();
            EditorApplication.update += Progress;
        }

        static void Progress()
        {
            if (_request is { IsCompleted: false })
            {
                return;
            }

            if (!_request.Status.Equals(StatusCode.Success))
            {
                Debug.LogWarning("Package list request failed.");
                EditorApplication.update -= Progress;
                return;
            }

            RemoveBuildProfile();

            foreach (var package in _request.Result)
            {
                if (package.name != PackageName) continue;
                EditorUtility.DisplayDialog("提示",
                    "233小游戏 \"cn.tuanjie.ersansan.host\" 已经更新为 \"cn.tuanjie.ersansan\"，旧版本包和配置文件将会自动移除。",
                    "好的");

                Client.Remove(package.name);
            }

            EditorApplication.update -= Progress;
        }

        static void RemoveBuildProfile()
        {
            var buildProfiles = AssetDatabase.FindAssets("t:BuildProfile", new[] { "Assets/Settings/Build Profiles" });
            foreach (var buildProfile in buildProfiles)
            {
                string buildProfilePath = AssetDatabase.GUIDToAssetPath(buildProfile);
				
                if (File.Exists(buildProfilePath))
                {
                    string rawText = File.ReadAllText(buildProfilePath);
                    
                    string pattern = @"class:\s*(DevHost|DefaultDevHost)";

                    MatchCollection matches = Regex.Matches(rawText, pattern);
                    if (matches.Count > 0)
                    {
                        AssetDatabase.DeleteAsset(buildProfilePath);
                    }
                }
            }
        }
    }
}
#endif