#if TUANJIE_2022_3_OR_NEWER

using System;
using System.Collections.Generic;
using System.IO;
using ersansan.UosCdn;
using UnityEditor;
using UnityEngine;

namespace ersansan.editor
{
    internal static class ASUOSHelper
    {
        private static int _selectedBuildProfileIndex = -1;
        private static string _selectedBuildProfileGuid = "";
        private static int _previousSelectedBuildProfileIndex = -2;

        internal static bool UploadCurrentToUOS(string localFolderPath)
        {
            if (string.IsNullOrEmpty(UOSConfig.BucketUuid) || string.IsNullOrEmpty(UOSConfig.BucketName) || string.IsNullOrEmpty(UOSConfig.BadgeName))
            {
                EditorUtility.DisplayDialog("Upload Failed", "Please select a bucket/badge to use before upload to UOS CDN.", "OK");
                return false;
            }

            bool result = UOSService.UploadEntries(Path.GetFullPath(localFolderPath));  

            if (result)
            {
                string releaseId = UOSService.CreateRelease("Upload");
                UOSService.CreateOrUpdateBadge(UOSConfig.BadgeName, releaseId);

                Debug.Log("All files have been uploaded successfully to UOS CDN.");
                return true;
            }
            else
            {
                Debug.LogError("Some files failed to upload to UOS CDN, please go to 'Window -> 小游戏宿主 -> UOS CDN' panel and click 'Upload to UOS CDN' to upload them.");
                return false;
            }
        }

        internal static bool UploadToUOS(string uosAppId, string uosAppSecret, string bucketUuid, string bucketName, string badgeName)
        {
            if (string.IsNullOrEmpty(bucketUuid) || string.IsNullOrEmpty(bucketName) || string.IsNullOrEmpty(badgeName))
            {
                EditorUtility.DisplayDialog("Upload Failed", "Please select a bucket/badge to use before upload to UOS CDN.", "OK");
                return false;
            }

            var toBeUploaded = new List<System.Tuple<ASResourceType, string>>();
            toBeUploaded.Add(Tuple.Create(ASResourceType.CustomCloudAssets, ASBuildConstants.k_CustomCloudAssetsPath));

            string uosAuthorizationToken = UOSConfig.GenerateUosAuthorizationToken(uosAppId, uosAppSecret);

            if (string.IsNullOrEmpty(uosAuthorizationToken))
            {
                return false;
            }

            bool result = Entry.UploadEntries(uosAppId, uosAuthorizationToken, bucketUuid, toBeUploaded);

            if (result)
            {
                string releaseId = UOSService.CreateRelease(uosAuthorizationToken, bucketUuid, "Upload");
                UOSService.CreateOrUpdateBadge(uosAuthorizationToken, bucketUuid, badgeName, releaseId);
                Debug.Log("All files have been uploaded successfully to UOS CDN.");
                return true;
            }
            else
            {
                Debug.LogError("Some files failed to upload to UOS CDN, please go to 'Window -> 小游戏宿主 -> UOS CDN' panel and click 'Upload to UOS CDN' to upload them.");
                return false;
            }
        }

        internal static void SyncCurrentEntries(string localFolderPath)
        {
            if (string.IsNullOrEmpty(UOSConfig.BucketUuid) || string.IsNullOrEmpty(UOSConfig.BucketName) || string.IsNullOrEmpty(UOSConfig.BadgeName))
            {
                EditorUtility.DisplayDialog("Sync Failed", "Please select a bucket/badge to use before sync to UOS CDN.", "OK");
                return;
            }

            bool result = UOSService.SyncEntries(Path.GetFullPath(localFolderPath));

            if (result)
            {
                string releaseId = UOSService.CreateRelease("Sync");
                UOSService.CreateOrUpdateBadge(UOSConfig.BadgeName, releaseId);

                Debug.Log("All files have been synced successfully to UOS CDN.");
            }
            else
            {
                Debug.LogError("Some files failed to sync to UOS CDN, please go to 'Window -> 小游戏宿主 -> UOS CDN' panel and click 'Sync to UOS CDN' to sync them.");
            }
        }
        internal static bool IsAnOnlineVersion(string badgeName, out string tagStr)
        {
            tagStr = string.Empty;
            return false;
        }

        internal static int SelectedBuildProfileIndex
        {
            get 
            { 
                if (_selectedBuildProfileIndex == -1 && !ProjectPrefs.HasKey("ASUOSHelper.SelectedBuildProfileIndex"))
                    return -1;
                if (_selectedBuildProfileIndex == -1)
                    _selectedBuildProfileIndex = ProjectPrefs.GetInt("ASUOSHelper.SelectedBuildProfileIndex", -1);
                return _selectedBuildProfileIndex; 
            }
            set 
            { 
                _selectedBuildProfileIndex = value;
                ProjectPrefs.SetInt("ASUOSHelper.SelectedBuildProfileIndex", _selectedBuildProfileIndex);
            }
        }

        internal static string SelectedBuildProfileGuid
        {
            get 
            { 
                if (string.IsNullOrEmpty(_selectedBuildProfileGuid))
                    _selectedBuildProfileGuid = ProjectPrefs.GetString("ASUOSHelper.SelectedBuildProfileGuid", "");
                return _selectedBuildProfileGuid; 
            }
            set 
            { 
                _selectedBuildProfileGuid = value ?? "";
                ProjectPrefs.SetString("ASUOSHelper.SelectedBuildProfileGuid", _selectedBuildProfileGuid);
            }
        }

        internal static int PreviousSelectedBuildProfileIndex
        {
            get 
            { 
                if (_previousSelectedBuildProfileIndex == -2 && !ProjectPrefs.HasKey("ASUOSHelper.PreviousSelectedBuildProfileIndex"))
                    return -2;
                if (_previousSelectedBuildProfileIndex == -2)
                    _previousSelectedBuildProfileIndex = ProjectPrefs.GetInt("ASUOSHelper.PreviousSelectedBuildProfileIndex", -2);
                return _previousSelectedBuildProfileIndex; 
            }
            set 
            { 
                _previousSelectedBuildProfileIndex = value;
                ProjectPrefs.SetInt("ASUOSHelper.PreviousSelectedBuildProfileIndex", _previousSelectedBuildProfileIndex);
            }
        }
    }
}

#endif  //   TUANJIE_2022_3_OR_NEWER, Auto generated by AddMacroForInstantGameFiles.exe
