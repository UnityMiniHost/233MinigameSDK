using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using LitJson;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using Unity.CloudEditor.Template.Manager.Editor.InternalBridge;
using UnityEditor;
using UnityEngine;
using UnityEngine.Networking;
using ZXing;
using ZXing.QrCode;

namespace ersansan.editor
{
    public class UploadWindow : EditorWindow
    {
        const string HostAddress = "https://ersansantuanjie.cn/";
        private const string ConnectAppLink = "https://developer.unity.cn/connectApp/download";
        private enum TempSessionStatus
        {
            Unknown,
            RefreshSuccess,
            RefreshFailed,
            Refreshing
        }

        private enum BundleStatus
        {
            Uploading,
            UploadSuccess,
            UploadFailed,
            Ready
        }
        private class UploadRecord
        {
            public string AppId;
            public string BuildVersion;
            public string BuildDescription;
            public string BundleId;
            public string BundleSize;
            public string UploadTime;
            public string RecordExpireTime;
            public string DashboardUrl;
            public string TempSessionUrl;
            public bool IsTempGameId;
            public Int64  TempSessionCreateTime;
            public BundleStatus BundleStatus;
            public TempSessionStatus TempSessionStatus;
            [JsonIgnore]
            public float Progress;
            [JsonIgnore]
            public string Message;
        }
        class TempSessionRequest
        {
            public string gameBundleId;
            public string packageType;
            public string splitGameVersionId;
        }

        class BundleStatusResponse
        {
            public string status;
            public string appId;
            public string createdTime;
            public string deletedTime;
            public string description;
            public string id;
            public string putUrl;
            public string splitJobId;
            public string updatedTime;
            public string uploader;
            public string uploaderId;
            public string version;
            public bool   useSplited;
            public bool released;
        }
        private int m_SelectedIndex = 0;
        private Texture2D m_TempSessionQRCode;
        private Texture2D m_YellowAlertIcon;
        private Texture2D m_RedAlertIcon;
        private Texture2D m_QuestionMarkIconBlue;
        private Texture2D m_LinkIcon;
        private Texture2D m_LoadingIcon;
        private float m_LoadingIconAngle;
        private string m_TempSessionUrl;
        private Vector2 m_ScrollPosition = Vector2.zero;
        private static CoroutineRunner m_CoroutineRunner = new CoroutineRunner(StoreJson);
        private static bool m_JsonLoaded = false;
        private static List<UploadRecord> m_UploadRecords = new List<UploadRecord>();
        private const Int64 SESSION_EXPIRE_IN_MS = 3 * 60 * 1000;
        private const int RECORD_CLEAN_IN_HOURS = 24 * 7;

        // [MenuItem("233小游戏/上传历史", false, 20)]
        static void ShowWindow()
        {
            // davidray: todo
            // PackageUpdateManager.CheckUpdate();
            // var win = GetWindow(typeof(UploadWindow), false, "233小游戏上传记录");
            // win.minSize = new Vector2(700, 500);
            // win.position = new Rect(100, 100, 600, 500);
            // win.Show();
        }

        public static void ShowWindow(string buildToUpload)
        {
            bool hasInstance = HasOpenInstances<UploadWindow>();
            
            var win = (UploadWindow)GetWindow(typeof(UploadWindow), false, "233小游戏上传记录");
            if (!hasInstance)
            {
                win.minSize = new Vector2(700, 500);
                win.position = new Rect(100, 100, 600, 500);
            }
            win.AddUploadJob(buildToUpload);
            win.Show();
        }

        private static void LoadJson()
        {
            var jsonFile = Path.Combine(Application.temporaryCachePath, ".upload-record.json");
            var expiredJsonFile = Path.Combine(Application.temporaryCachePath, ".expired-upload.json");
            if (File.Exists(jsonFile))
            {
                var recordJson = File.ReadAllText(jsonFile); 
                m_UploadRecords = JsonConvert.DeserializeObject<List<UploadRecord>>(recordJson);
                if (m_UploadRecords != null && m_UploadRecords.Count > 0)
                {
                    List<UploadRecord> expiredRecord = new List<UploadRecord>();
                    if (File.Exists(expiredJsonFile))
                    {
                        expiredRecord = JsonConvert.DeserializeObject<List<UploadRecord>>(File.ReadAllText(expiredJsonFile));
                    }

                    bool hasNewExpiredRecord = false;
                    foreach (UploadRecord record in m_UploadRecords.ToArray())
                    {
                        if (DateTime.TryParse(record.UploadTime, out var updateTime) && DateTime.Now - updateTime > TimeSpan.FromHours(RECORD_CLEAN_IN_HOURS))
                        {
                            record.RecordExpireTime = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss");
                            expiredRecord.Insert(0, record);
                            m_UploadRecords.Remove(record);
                            hasNewExpiredRecord = true;
                        }
                    }
                   
                    if (hasNewExpiredRecord)
                    {
                        File.WriteAllText(jsonFile, JsonConvert.SerializeObject(m_UploadRecords, Formatting.Indented));
                        File.WriteAllText(expiredJsonFile, JsonConvert.SerializeObject(expiredRecord, Formatting.Indented));
                    }
                }
               
            }
            if (m_UploadRecords == null)
            {
                m_UploadRecords = new List<UploadRecord>();
            }
           
        }

        private static void StoreJson()
        {
            var jsonFile = Path.Combine(Application.temporaryCachePath, ".upload-record.json");
            if (m_UploadRecords != null)
            {
                File.WriteAllText(jsonFile, JsonConvert.SerializeObject(m_UploadRecords, Formatting.Indented));
            }
        }
        private void OnEnable()
        {
            if (!m_JsonLoaded) 
            {
                m_JsonLoaded = true;
                LoadJson();
            }
            m_LoadingIcon = AssetDatabase.LoadAssetAtPath<Texture2D>($"Packages/cn.tuanjie.minihost/Texture/loading.png");
            m_LinkIcon = AssetDatabase.LoadAssetAtPath<Texture2D>(
                EditorGUIUtility.isProSkin?
                    "Packages/cn.tuanjie.minihost/Texture/external_link_white.png":
                    "Packages/cn.tuanjie.minihost/Texture/external_link_black.png");
            m_RedAlertIcon = AssetDatabase.LoadAssetAtPath<Texture2D>("Packages/cn.tuanjie.minihost/Texture/red_alert.png");
            m_YellowAlertIcon = AssetDatabase.LoadAssetAtPath<Texture2D>("Packages/cn.tuanjie.minihost/Texture/yellow_alert.png");
            m_QuestionMarkIconBlue = AssetDatabase.LoadAssetAtPath<Texture2D>("Packages/cn.tuanjie.minihost/Texture/question_mark_blue.png");
            m_SelectedIndex = 0;
            if (m_UploadRecords.Count > 0 && 
                (m_UploadRecords[m_SelectedIndex].BundleStatus == BundleStatus.UploadSuccess 
                || m_UploadRecords[m_SelectedIndex].BundleStatus == BundleStatus.Ready))
            {
                AddRefreshJob(m_UploadRecords[m_SelectedIndex]);
            }
        }
        

        private void Update()
        {
            Repaint();
        }


        private void AddUploadJob(string buildToUpload)
        {
            if (!ExtractBuildInfo(buildToUpload, out string appId, out string buildVersion, out string buildDescription, out var buildSize))
            {
                Debug.LogError("无效游戏包。请确保上传通过团结小宿主插件构建的游戏包");
                return;
            }
            if (!HasValidToken)
            {
                Debug.LogError($"[上传失败]获取Token失败。请登录Unity/Tuanjie Hub 并重试");
                return;
            }
            UploadRecord record = new UploadRecord
            {
                AppId = appId,
                IsTempGameId = string.IsNullOrEmpty(appId),
                BuildVersion = buildVersion,
                BuildDescription = buildDescription,
                BundleSize = buildSize,
                TempSessionStatus = TempSessionStatus.Unknown,
                BundleStatus = BundleStatus.Uploading,
                UploadTime = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss")
            };
            m_UploadRecords.Insert(0, record);
            m_SelectedIndex = 0;
            var uploader = new FileUploader().WithAppId(appId)
                .WithBundleDescription(buildDescription)
                .WithBundleVersion(buildVersion)
                .WithHostAddress(HostAddress)
                .WithUploadFiles(buildToUpload)
                .WithUploadProgressHandler((m, p) =>
                {
                    if ((int)(p*100) != (int)(record.Progress*100))
                    {
                        Debug.Log($"[{m}{record.Progress * 100 : 0}%]AppId: {appId}, buildVersion: {buildVersion}, file: {buildToUpload.Replace('\\', '/')}");
                    }
                    record.Progress = p;
                    record.Message = m;
                })
                .WithUploadFinishHandler((respAppId, dashboardUrl,bundleId) =>
                {
                    if (string.IsNullOrEmpty(bundleId))
                    {
                        record.DashboardUrl = dashboardUrl;
                        record.BundleStatus = BundleStatus.UploadFailed; 
                        record.AppId = respAppId;
                        Debug.LogError($"[上传失败]AppId: {appId}, buildVersion: {buildVersion}, file: {buildToUpload.Replace('\\', '/')}");
                    }
                    else
                    {
                        Debug.Log($"[上传成功]AppId: {appId}, buildVersion: {buildVersion}, file: {buildToUpload.Replace('\\', '/')}");
                        record.AppId = respAppId;
                        record.BundleId = bundleId;
                        record.BundleStatus = BundleStatus.UploadSuccess;
                        record.DashboardUrl = dashboardUrl;
                        AddRefreshJob(record);
                    }
                })
                .Build();
            m_CoroutineRunner.StartCoroutine(uploader.Upload());
        }

        private bool HasValidToken => !string.IsNullOrEmpty(UnityConnectSession.GetAccessToken());
        
        private void AddRefreshJob(UploadRecord record)
        {
            if (!HasValidToken)
            {
                Debug.LogError($"[刷新二维码失败]获取Token失败。请登录Unity/Tuanjie Hub 并重试");
                return;
            }
            m_CoroutineRunner.StartCoroutine(RefreshTempSession(record));
        }
        private static IEnumerator RefreshTempSession(UploadRecord record) 
        {
            record.TempSessionStatus = TempSessionStatus.Refreshing;
            if (record.BundleStatus != BundleStatus.Ready)
            {
                yield return CheckBundleStatus(record);
            }

            if (record.BundleStatus != BundleStatus.Ready)
            {
                record.TempSessionStatus = TempSessionStatus.RefreshFailed;
                yield break;
            }
            Uri hostUri = new Uri(HostAddress.TrimEnd('/'));
            Uri routeUri = new Uri(hostUri, $"api/game_app/{record.AppId}/temp_session");
            var tempSessionRequest = new TempSessionRequest();
            tempSessionRequest.gameBundleId = record.BundleId;
            tempSessionRequest.splitGameVersionId = "";
            tempSessionRequest.packageType = "original";
            UnityWebRequest webRequest = WebRequestUtils.PostJson(routeUri, JsonConvert.SerializeObject(tempSessionRequest, Formatting.Indented));
            webRequest.SetRequestHeader("X-Unity-Access-Token", UnityConnectSession.GetAccessToken());
            var syncOp = webRequest.SendWebRequest();
            while (!syncOp.isDone)
            {
                yield return null;
            }
            if (webRequest.result != UnityWebRequest.Result.Success)
            {
                
                string jsonResponse = webRequest.downloadHandler?.text;
                var errorDetails = JObject.Parse(jsonResponse);
                if (errorDetails["error"]?.ToString() == "Unauthorized")
                {
                    Debug.LogError("[上传失败]应用未获得授权，请检查Hub的登录状态或者Licenses。");
                }
                else
                {
                    Debug.LogError($"Getting temp session failed, status: {webRequest.result.ToString()}. {webRequest.downloadHandler?.text}");
                }
                record.TempSessionStatus = TempSessionStatus.RefreshFailed;
                yield break;
            }
            record.TempSessionUrl = webRequest.downloadHandler.text;
            record.TempSessionStatus = TempSessionStatus.RefreshSuccess;
            record.TempSessionCreateTime = DateTimeOffset.Now.ToUnixTimeMilliseconds();
        }

        private static IEnumerator CheckBundleStatus(UploadRecord record)
        {
            int retries = 0;
            var delayFor1Second = new CoroutineRunner.DelayForSeconds(1);
            while (retries < 10)
            {
                ++retries;
                Uri hostUri = new Uri(HostAddress.TrimEnd('/'));
                Uri routeUri = new Uri(hostUri, $"api/game_app/{record.AppId}/bundle/{record.BundleId}");
                UnityWebRequest webRequest = UnityWebRequest.Get(routeUri);
                webRequest.SetRequestHeader("X-Unity-Access-Token", UnityConnectSession.GetAccessToken());
                var syncOp = webRequest.SendWebRequest();
                while (!syncOp.isDone)
                {
                    yield return null;
                }
                if (webRequest.result != UnityWebRequest.Result.Success)
                {
                    Debug.LogError(
                        $"[Attempt {retries}/{10}]Check bundle status failed, status: {webRequest.result.ToString()}. {webRequest.downloadHandler?.text}");
                    yield return delayFor1Second;
                }
                else
                {
                    BundleStatusResponse response = JsonConvert.DeserializeObject<BundleStatusResponse>(webRequest.downloadHandler.text);
                    if (response.status != "requireCheck" && response.status != "checking")
                    {
                        record.BundleStatus = BundleStatus.Ready;
                        yield break;
                    }
                    
                    Debug.Log("game is not ready. Retrying in 1 second.");
                    yield return delayFor1Second;
                }
            }
            
        }
        
        
        private bool ExtractBuildInfo(string buildFile, out string appId, out string buildVersion, out string buildDescription, out string buildSize)
        {
            appId = null;
            buildVersion = null;
            buildDescription = null;
            buildSize = null;
            if (!File.Exists(buildFile) || !buildFile.EndsWith("game.zip"))
            {
                return false;
            }
            var zipF = ZipFile.OpenRead(buildFile);
            if (zipF != null)
            {
                var gameJsonEntry = zipF.GetEntry("game.json");
                if (gameJsonEntry == null)
                {
                    return false;
                }
                using (StreamReader reader = new StreamReader(gameJsonEntry.Open()))
                {
                    string content = reader.ReadToEnd();
                    var gameJson = JsonMapper.ToObject(content);
                    if (!gameJson.ContainsKey("appId") || !gameJson.ContainsKey("productVersion") || !gameJson.ContainsKey("buildDescription"))
                    {
                        return false;
                    }
                    appId = gameJson["appId"].ToString();
                    buildVersion = gameJson["productVersion"].ToString();
                    buildDescription = gameJson["buildDescription"].ToString();
                    buildSize = FormatFileSize(new FileInfo(buildFile).Length);
                    return true;
                }
            }
            return false;
            
        }
        

        private void OnGUI()
        {
            // davidray: do nothing
            // if (m_SelectedIndex >= m_UploadRecords.Count || m_SelectedIndex < 0)
            // {
            //     m_SelectedIndex = 0;
            // }
            // if (m_UploadRecords.Count > 0 && m_SelectedIndex >= 0)
            // {
            //     DrawBuildInfo(m_UploadRecords[m_SelectedIndex]);
            // }
            // else
            // {
            //     DrawBuildInfo(new UploadRecord());
            // }
            // DrawUploadRecords();
            // DrawUploadIcon();
        }
        //Workaround: Store QRCode when GUILayoutUtility.GetRect return valid Rect (when Event.current.type == EventType.Layout)
        //Otherwise UI layout is wrong (on Unity 2021.3)
        Rect m_QRCodeRect = Rect.zero;
        void DrawBuildInfo(UploadRecord record)
        {
            GUILayout.Label("上传信息");
            GUILayout.BeginHorizontal("box");
            GUILayout.BeginVertical();
            
            
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10), GUILayout.Height(25));
            EditorGUILayout.LabelField("版本", GUILayout.Width(200), GUILayout.Height(25));
            EditorGUILayout.LabelField(record.BuildVersion, GUILayout.Width(200), GUILayout.Height(25));
            GUILayout.EndHorizontal();
            GUILayout.Space(8);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10), GUILayout.Height(25));
            EditorGUILayout.LabelField("描述", GUILayout.Width(200), GUILayout.Height(25));
            EditorGUILayout.LabelField(record.BuildDescription, GUILayout.Width(200), GUILayout.Height(25));
            GUILayout.EndHorizontal();
            GUILayout.Space(8);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10), GUILayout.Height(25));
            EditorGUILayout.LabelField("Game ID", GUILayout.Width(200), GUILayout.Height(25));
            EditorGUILayout.LabelField(record.IsTempGameId ? "默认游戏" : record.AppId, GUILayout.Width(200), GUILayout.Height(25));
            GUILayout.EndHorizontal();
            GUILayout.Space(8);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10), GUILayout.Height(25));
            EditorGUILayout.LabelField("游戏大小", GUILayout.Width(200), GUILayout.Height(25));
            EditorGUILayout.LabelField(record.BundleSize, GUILayout.Width(200), GUILayout.Height(25));
            GUILayout.EndHorizontal();
            GUILayout.Space(8);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10), GUILayout.Height(25));
            EditorGUILayout.LabelField("上传时间", GUILayout.Width(200), GUILayout.Height(25));
            EditorGUILayout.LabelField(record.UploadTime, GUILayout.Width(200), GUILayout.Height(25));
            GUILayout.EndHorizontal();
            GUILayout.Space(35);

            GUILayout.EndVertical();
            
            
            if (!string.IsNullOrEmpty(record.BundleId))
            {
                GUILayout.BeginVertical();
                GUILayout.Space(7);
                Rect rect = GUILayoutUtility.GetRect(150, 150, GUILayout.ExpandWidth(false), GUILayout.ExpandHeight(false));
                if (rect.width > 1)
                {
                    m_QRCodeRect = rect;
                }
                if (m_TempSessionUrl != record.TempSessionUrl)
                {
                    m_TempSessionUrl = record.TempSessionUrl;
                    m_TempSessionQRCode = GenerateQRCode(m_TempSessionUrl);
                }

                if (m_TempSessionQRCode == null && !string.IsNullOrEmpty(m_TempSessionUrl))
                {
                    m_TempSessionQRCode = GenerateQRCode(m_TempSessionUrl);
                }
                GUI.Label(m_QRCodeRect, m_TempSessionQRCode);
                var timeToExpire = Math.Max(SESSION_EXPIRE_IN_MS - (DateTimeOffset.Now.ToUnixTimeMilliseconds() - record.TempSessionCreateTime), 0);
                if (record.TempSessionStatus == TempSessionStatus.Refreshing)
                {
                    EditorGUI.DrawRect(m_QRCodeRect, new Color(0.7f, 0.7f, 0.7f, 0.9f));
                    Color originalContentColor = GUI.contentColor;
                    GUI.contentColor = new Color(0.2f, 0.2f, 0.2f);
                    GUIStyle style = new GUIStyle(GUI.skin.label);
                    style.alignment = TextAnchor.MiddleCenter;
                    GUI.Label(m_QRCodeRect, "\n\n 加载中...", style);
                    GUI.contentColor = originalContentColor;
                    Rect loadingRect = new Rect(m_QRCodeRect.xMin + m_QRCodeRect.width / 2 - 18, m_QRCodeRect.yMin + 30, 36, 36);
                    Matrix4x4 oldMatrix = GUI.matrix;
                    Vector2 pivot = loadingRect.position + loadingRect.size / 2;
                    m_LoadingIconAngle = (m_LoadingIconAngle + 0.1f) % 360;
                    GUIUtility.RotateAroundPivot(m_LoadingIconAngle, pivot);
                    GUI.Label(loadingRect, m_LoadingIcon);
                    GUI.matrix = oldMatrix;
                    
                }
                else if (record.TempSessionStatus == TempSessionStatus.RefreshFailed || timeToExpire == 0)
                {
                    Color originalBgColor = GUI.backgroundColor;
                    Color originalContentColor = GUI.contentColor;
                    GUI.backgroundColor = new Color(5, 5, 5, 0.9f);
                    GUI.contentColor = new Color(0.4f, 0.4f, 0.4f);
                    if (GUI.Button(m_QRCodeRect, 
                            record.TempSessionStatus == TempSessionStatus.RefreshFailed ? "\n\n二维码生成失败\n请点击刷新" : "\n\n二维码已过期\n请点击刷新"))
                    {
                        AddRefreshJob(record);
                    }
                    GUI.backgroundColor = originalBgColor;
                    GUI.contentColor = originalContentColor;
                    Rect alertRect = new Rect(m_QRCodeRect.xMin + m_QRCodeRect.width / 2 - 18, m_QRCodeRect.yMin + 18, 36, 36);
                    GUI.Label(alertRect, record.TempSessionStatus == TempSessionStatus.RefreshFailed ? m_RedAlertIcon : m_YellowAlertIcon);
                }

                if (record.TempSessionStatus == TempSessionStatus.RefreshSuccess && timeToExpire > 0)
                {
                    GUIStyle labelMiddle= new GUIStyle(EditorStyles.label)
                    {
                        alignment = TextAnchor.MiddleCenter,
                        margin = new RectOffset(0, 0, 0, 0),
                    };
                    GUIStyle linkLeft= new GUIStyle(EditorStyles.linkLabel)
                    {
                        alignment = TextAnchor.MiddleLeft,
                        margin = new RectOffset(0, 0, 0, 0),
                    };
                    GUILayout.Space(5);
                    GUILayout.Label($"{timeToExpire/1000}秒后过期", labelMiddle, GUILayout.Width(m_QRCodeRect.width));
                    var buttonRect = GUILayoutUtility.GetLastRect();
                    GUILayout.Space(5);
                    buttonRect.y += buttonRect.height + 5;
                    buttonRect.width += 20;
                    buttonRect.x -= 8;
                    if (GUI.Button(buttonRect, new GUIContent("请使用Connect App扫码体验", "点击打开Connect App下载页面"), linkLeft))
                    {
                        Application.OpenURL(ConnectAppLink);
                    }

                    var questionMarkRect = buttonRect;
                    questionMarkRect.x += questionMarkRect.width - 5;
                    questionMarkRect.y += 2;
                    questionMarkRect.width = questionMarkRect.height;
                    if(GUI.Button(questionMarkRect, m_QuestionMarkIconBlue, EditorStyles.label))
                    {
                        Application.OpenURL(HostAddress);
                    }
                }
                GUILayout.EndVertical();
                var linkRect = GUILayoutUtility.GetRect(15, 15, GUILayout.ExpandWidth(false), GUILayout.ExpandHeight(false));
                if (!record.IsTempGameId)
                {
                    if (GUI.Button(linkRect,m_LinkIcon, EditorStyles.label))
                    {
                        Application.OpenURL(record.DashboardUrl);
                    }
                }
            }
           
            
            GUILayout.EndHorizontal();
        }
        private void DrawUploadRecords()
        {
            GUIStyle labelLeft = new GUIStyle(GUI.skin.label)
            {
                alignment = TextAnchor.MiddleLeft
            };
            GUIStyle labelMiddle= new GUIStyle(GUI.skin.label)
            {
                alignment = TextAnchor.MiddleCenter
            };
            GUILayout.Label("上传历史");
            GUILayout.BeginVertical("box");
            m_ScrollPosition = EditorGUILayout.BeginScrollView(m_ScrollPosition, GUILayout.Width(position.width-10), GUILayout.Height(position.height - 300));
            GUILayout.BeginHorizontal();
            GUILayout.Space(10);
            var itemWidth = (position.width - 60) / 3;
            GUILayout.Label("版本", labelLeft, GUILayout.Width(itemWidth));
            GUILayout.Label("上传时间", labelMiddle, GUILayout.Width(itemWidth));
            GUILayout.FlexibleSpace();
            GUILayout.Label("操作");
            GUILayout.Space(35);
            GUILayout.EndHorizontal();
            List<UploadRecord> toDelete = new List<UploadRecord>();
            for (int i = 0; i < m_UploadRecords.Count; i++)
            {
                var record = m_UploadRecords[i];
                GUILayout.Space(10);
                GUILayout.BeginHorizontal();
                GUILayout.Space(10);
                var versionText = record.BundleStatus switch
                {
                    BundleStatus.UploadFailed => $"{record.BuildVersion}    上传失败，请重新上传！",
                    BundleStatus.Uploading => $"{record.BuildVersion}    {record.Message}{record.Progress * 100: 0}%",
                    _ => $"{record.BuildVersion}"
                };
                GUILayout.Label(versionText, labelLeft, GUILayout.Width(itemWidth));
                var lineRect = GUILayoutUtility.GetLastRect();
                lineRect.x = 0; 
                lineRect.y -= 5;
                lineRect.width = position.width;
                lineRect.height += 10;
                GUILayout.Label(record.UploadTime, labelMiddle, GUILayout.Width(itemWidth));
                GUILayout.FlexibleSpace();
                switch (record.BundleStatus)
                {
                    case BundleStatus.UploadFailed:
                        if (GUILayout.Button("查看", EditorStyles.linkLabel))
                        {
                            m_SelectedIndex =  i;
                        }
                        if (GUILayout.Button("删除", EditorStyles.linkLabel))
                        {
                            toDelete.Add(record);
                            if (m_SelectedIndex == i)
                            {
                                if (m_SelectedIndex + 1 < m_UploadRecords.Count)
                                {
                                    var nextSelected = m_UploadRecords[m_SelectedIndex + 1];
                                    if (nextSelected.BundleStatus == BundleStatus.Ready || nextSelected.BundleStatus == BundleStatus.UploadSuccess)
                                    {
                                        AddRefreshJob(nextSelected);
                                    }
                                }
                            }
                        }
                        GUILayout.Space(24);

                        break;
                    case BundleStatus.Uploading:
                        GUILayout.Label("上传中");
                        GUILayout.Space(30);
                        break;
                    case BundleStatus.UploadSuccess:
                    case BundleStatus.Ready:   
                        if (GUILayout.Button("查看", EditorStyles.linkLabel))
                        {
                            if (m_SelectedIndex != i)
                            {
                                AddRefreshJob(record);
                                m_SelectedIndex =  i;
                            }
                        }
                        GUILayout.Space(35);

                        break;
                    
                }
                
                if (m_SelectedIndex == i)
                {
                    EditorGUI.DrawRect(lineRect, new Color(0.5f, 0.5f, 0.5f, 0.3f));
                }
                if (lineRect.Contains(Event.current.mousePosition))
                {
                    EditorGUI.DrawRect(lineRect, new Color(0.7f, 0.7f, 0.7f, 0.05f));
                }
                GUILayout.EndHorizontal();
            }

            foreach (var record in toDelete)
            {
                m_UploadRecords.Remove(record);
            }
            EditorGUILayout.EndScrollView();
            GUILayout.EndVertical();
        }
       

        void DrawUploadIcon()
        {
            GUILayout.FlexibleSpace();
            GUILayout.BeginHorizontal();
            GUILayout.FlexibleSpace();
            if (GUILayout.Button("上传", GUILayout.Width(70), GUILayout.Height(20)))
            {
                var selectedFile =
                    EditorUtility.OpenFilePanelWithFilters("上传游戏包", "请选择需要上传的游戏包", new string[] { "Game bundle", "zip" });
                if (!string.IsNullOrEmpty(selectedFile))
                {
                    if (new FileInfo(selectedFile).Name != "game.zip")
                    {
                        Debug.LogError("无效游戏包。游戏包需要命名为game.zip");
                    }
                    else
                    {
                        AddUploadJob(selectedFile);
                    }
                }
            }
            GUILayout.Space(10);
            GUILayout.EndHorizontal();
            GUILayout.Space(10);
        }
     
        
        static string FormatFileSize(long fileSizeInBytes)
        {
            const double oneKB = 1024;
            const double oneMB = oneKB * 1024;

            if (fileSizeInBytes < oneKB)
            {
                return fileSizeInBytes + " B";
            }
            else if (fileSizeInBytes < oneMB)
            {
                double sizeKB = fileSizeInBytes / oneKB;
                return sizeKB.ToString("0.##") + " KB";
            }
            else
            {
                double sizeMB = fileSizeInBytes / oneMB;
                return sizeMB.ToString("0.##") + " MB";
            }
        }

      
        static Texture2D GenerateQRCode(string url)
        {
            if (string.IsNullOrEmpty(url))
            {
                return null;
            }
            var writer = new BarcodeWriter
            {
                Format = BarcodeFormat.QR_CODE,
                Options = new QrCodeEncodingOptions
                {
                    Height = 150,
                    Width = 150,
                    Margin = 2,
                    PureBarcode = true
                }
            };

            Color32[] colors = writer.Write(url);
            Texture2D qrCodeTexture =
                new Texture2D(writer.Options.Width, writer.Options.Height, TextureFormat.RGBA32, false);
            qrCodeTexture.SetPixels32(colors);
            qrCodeTexture.Apply();
            return qrCodeTexture;
        }
    }
}