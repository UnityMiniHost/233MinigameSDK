#if TUANJIE_2022_3_OR_NEWER

using System;
using System.Text;
using ersansan.UosCdn;
using UnityEditor;

namespace ersansan.editor
{
    internal static class UOSConfig
    {
        private const string Prefix = "UOSConfig.";

        public static string UosAppId
        {
            get => ProjectPrefs.GetString(Prefix + "UosAppId", "");
            set => ProjectPrefs.SetString(Prefix + "UosAppId", value ?? "");
        }

        public static string UosAppSecret
        {
            get => ProjectPrefs.GetString(Prefix + "UosAppSecret", "");
            set => ProjectPrefs.SetString(Prefix + "UosAppSecret", value ?? "");
        }

        public static string BucketUuid
        {
            get => ProjectPrefs.GetString(Prefix + "BucketUuid", "");
            set => ProjectPrefs.SetString(Prefix + "BucketUuid", value ?? "");
        }

        public static string BucketName
        {
            get => ProjectPrefs.GetString(Prefix + "BucketName", "");
            set => ProjectPrefs.SetString(Prefix + "BucketName", value ?? "");
        }

        public static string BadgeName
        {
            get => ProjectPrefs.GetString(Prefix + "BadgeName", "");
            set => ProjectPrefs.SetString(Prefix + "BadgeName", value ?? "");
        }

        public static string UosAuthorizationToken =>
            GenerateUosAuthorizationToken(UosAppId, UosAppSecret);

        public static string GenerateUosAuthorizationToken(string uosAppId, string uosAppSecret)
        {
            if (
                string.IsNullOrEmpty(uosAppId)
                || string.IsNullOrEmpty(uosAppSecret)
                || uosAppId.Length != 36
            )
            {
                return "";
            }
            return Convert.ToBase64String(Encoding.ASCII.GetBytes($"{uosAppId}:{uosAppSecret}"));
        }

        public static string CDNPath => GenerateCDNPath(BucketUuid, BucketName, BadgeName);

        public static string GenerateCDNPath(
            string uosBucketUuid,
            string uosBucket,
            string uosBadge
        )
        {
            if (
                string.IsNullOrEmpty(uosBucketUuid)
                || string.IsNullOrEmpty(uosBucket)
                || string.IsNullOrEmpty(uosBadge)
            )
            {
                return "";
            }
            return $"{UOSInfo.DownloadApiHost}client_api/v1/buckets/{uosBucketUuid}/release_by_badge/{uosBadge}/content";
        }
    }
}
#endif