#if TUANJIE_2022_3_OR_NEWER

using ersansan.UosCdn;

namespace ersansan.editor
{
    internal struct SimpleBadge
    {
        public string Name { get; set; }
        public string ReleaseId { get; set; }
        public bool Locked { get; set; }
    }

    internal struct SimpleBucket
    {
        public string Name { get; set; }
        public string Id { get; set; }
    }
    
    internal static class UOSService
    {
         internal static SimpleBucket[] LoadBuckets()
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return null;

            Bucket[] buckets = Bucket.LoadBuckets(UOSConfig.UosAuthorizationToken);
            if (buckets == null)
                return null;

            SimpleBucket[] smbuckets = new SimpleBucket[buckets.Length];
            for (int i = 0; i < buckets.Length; i++)
            {
                smbuckets[i].Id = buckets[i].id;
                smbuckets[i].Name = buckets[i].name;
            }
            return smbuckets;
        }
        
        internal static SimpleBadge[] LoadBadges()
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return null;

            if (string.IsNullOrEmpty(UOSConfig.BucketUuid))
                return null;

            Badge[] badges = Badge.LoadBadges(UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid);
            if (badges == null)
                return null;

            SimpleBadge[] smBadges = new SimpleBadge[badges.Length];
            for (int i = 0; i < badges.Length; i++)
            {
                smBadges[i].Name = badges[i].name;
                smBadges[i].ReleaseId = badges[i].releaseid;
                smBadges[i].Locked = badges[i].islocked.Equals("true");
            }
            return smBadges;
        }

        internal static void LockBadge(string badgeName, string releaseId, bool toLock)
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return;

            if (string.IsNullOrEmpty(UOSConfig.BucketUuid))
                return;

            Badge.LockBadge(UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid, badgeName, releaseId, toLock);
        }

        internal static string GetLatestReleaseId()
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return null;

            if (string.IsNullOrEmpty(UOSConfig.BucketUuid))
                return null;

            Badge[] badges = Badge.LoadBadges(UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid);
            if (badges == null)
                return null;


            for (int i = 0; i < badges.Length; i++)
            {
                if (badges[i].name.Equals("latest"))
                    return badges[i].releaseid;
            }
            return null;
        }
        
        internal static Project LoadProject()
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return null;

            return Project.LoadProject(UOSConfig.UosAuthorizationToken);
        }
        
        internal static bool UploadEntries(string path)
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return false;

            return Entry.UploadEntries(UOSConfig.UosAppId, UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid, path);
        }

        internal static bool SyncEntries(string path)
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return false;

            return Entry.SyncEntries(UOSConfig.UosAppId, UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid, path);
        }
        
        internal static void CreateBucket(string bucketName, string des)
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return;

            Bucket.CreateBucket(UOSConfig.UosAuthorizationToken, bucketName, des);
        }

        internal static string CreateRelease(string des)
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return null;

            return Release.CreateRelease(UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid, des);
        }

        internal static string CreateRelease(string uosAuthorizationToken, string bucketUuid, string des)
        {
            if(string.IsNullOrEmpty(uosAuthorizationToken) || string.IsNullOrEmpty(bucketUuid))
                return null;
            return Release.CreateRelease(uosAuthorizationToken, bucketUuid, des);
        }

        internal static void CreateOrUpdateBadge(string badgeName, string releaseid)
        {
            if (string.IsNullOrEmpty(UOSConfig.UosAuthorizationToken))
                return;

            Badge.CreateOrUpdateBadge(UOSConfig.UosAuthorizationToken, UOSConfig.BucketUuid, badgeName, releaseid);
        }

        internal static void CreateOrUpdateBadge(string uosAuthorizationToken, string bucketUuid, string badgeName, string releaseid)
        {
            if(string.IsNullOrEmpty(uosAuthorizationToken) || string.IsNullOrEmpty(bucketUuid))
                return;
            Badge.CreateOrUpdateBadge(uosAuthorizationToken, bucketUuid, badgeName, releaseid);
        }
    }

}
#endif