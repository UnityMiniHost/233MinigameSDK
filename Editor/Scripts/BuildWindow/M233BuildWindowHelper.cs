using System;
using System.Collections.Generic;
using System.IO;
using UnityEditor;
using UnityEngine;
using UnityEngine.Rendering;
using System.Linq;

namespace m233.editor
{
    [InitializeOnLoad]
    public class M233BuildWindowHelper
    {
        private static SettingsHelper helper;

        static M233BuildWindowHelper()
        {
            helper = new SettingsHelper();
        }

        public static void OnSettingsGUI(bool showBuildPath)
        {
            helper.OnSettingsGUI(showBuildPath);
        }

        public static void OnDisable()
        {
            helper.OnDisable();
        }

        public static void UpdateWebGL2()
        {
            helper.UpdateWebGL2();
        }
    }

    public class SettingsHelper
    {
        private Dictionary<string, string> formInputData = new Dictionary<string, string>();
        private Dictionary<string, int> formIntPopupData = new Dictionary<string, int>();
        private Dictionary<string, bool> formCheckboxData = new Dictionary<string, bool>();
//#if TUANJIE_2022_3_OR_NEWER
//        private bool m_UpdateCDN = false;
//#endif
        protected virtual M233EditorScriptObject config => UnityUtil.GetEditorConf("minihost", "Assets/M233-WASM-SDK-V2/Editor/MiniGameConfig.asset");

        private Vector2 scrollRoot;
        private bool foldBaseInfo = true;
        protected bool foldDebugOptions = true;
        private bool foldInstantGame = false;
        private Texture loadingIcon;

        public void addBundlePathIdentifier(string value)
        {
            string identifier = config.ProjectConf.bundlePathIdentifier;
            if (identifier[identifier.Length - 1] != ';')
            {
                identifier += ";";
            }

            identifier += value;
            config.ProjectConf.bundlePathIdentifier = identifier;
        }

        public void loadData()
        {
            this.setData("projectName", PlayerSettings.productName);
            this.setData("appid",  config.ProjectConf.Appid);

            this.setData("assetLoadType", config.ProjectConf.assetLoadType);
            this.setData("compressDataPackage", config.ProjectConf.compressDataPackage);
            this.setData("videoUrl", config.ProjectConf.VideoUrl);
            this.setData("orientation", (int)config.ProjectConf.Orientation);
            this.setData("dst", config.ProjectConf.DST);
            this.setData("bundleHashLength", config.ProjectConf.bundleHashLength.ToString());
            this.setData("bundlePathIdentifier", config.ProjectConf.bundlePathIdentifier);
            this.setData("bundleExcludeExtensions", config.ProjectConf.bundleExcludeExtensions);
            this.setData("preloadFiles", config.ProjectConf.preloadFiles);
            this.setData("developBuild", config.CompileOptions.DevelopBuild);
            this.setData("scriptDebugging", config.CompileOptions.ScriptDebugging);
            this.setData("autoProfile", config.CompileOptions.AutoProfile);
            this.setData("scriptOnly", config.CompileOptions.ScriptOnly);
            this.setData("il2CppOptimizeSize", config.CompileOptions.Il2CppOptimizeSize);
            this.setData("profilingFuncs", config.CompileOptions.profilingFuncs);
            this.setData("profilingMemory", config.CompileOptions.ProfilingMemory);
            this.setData("deleteStreamingAssets", config.CompileOptions.DeleteStreamingAssets);
            this.setData("cleanBuild", config.CompileOptions.CleanBuild);
            this.setData("customNodePath", config.CompileOptions.CustomNodePath);
            this.setData("webgl2", config.CompileOptions.Webgl2);
            this.setData("iOSPerformancePlus", config.CompileOptions.enableIOSPerformancePlus);
            this.setData("fbslim", config.CompileOptions.fbslim);
            this.setData("bgImageSrc", config.ProjectConf.bgImageSrc);
            this.setData("isCoverviewCustomized", config.ProjectConf.isCoverviewCustomized);
            this.setData("memorySize", config.ProjectConf.MemorySize.ToString());
            this.setData("hideAfterCallMain", config.ProjectConf.HideAfterCallMain);

            this.setData("dataFileSubPrefix", config.ProjectConf.dataFileSubPrefix);
            this.setData("maxStorage", config.ProjectConf.maxStorage.ToString());
            this.setData("defaultReleaseSize", config.ProjectConf.defaultReleaseSize.ToString());
            this.setData("texturesHashLength", config.ProjectConf.texturesHashLength.ToString());
            this.setData("texturesPath", config.ProjectConf.texturesPath);
            this.setData("needCacheTextures", config.ProjectConf.needCacheTextures);
            this.setData("loadingBarWidth", config.ProjectConf.loadingBarWidth.ToString());
            this.setData("needCheckUpdate", config.ProjectConf.needCheckUpdate);
            this.setData("disableHighPerformanceFallback", config.ProjectConf.disableHighPerformanceFallback);
            this.setData("autoAdaptScreen", config.CompileOptions.autoAdaptScreen);
            this.setData("showMonitorSuggestModal", config.CompileOptions.showMonitorSuggestModal);
            this.setData("enableProfileStats", config.CompileOptions.enableProfileStats);
            this.setData("enableRenderAnalysis", config.CompileOptions.enableRenderAnalysis);
            this.setData("brotliMT", config.CompileOptions.brotliMT);

            // this.setData("AutoUploadOnBuild", config.AutoUploadOnBuild);
            this.setData("buildVersion", config.ProjectConf.buildVersion);
            this.setData("buildDescription", config.ProjectConf.buildDescription);
        }

        public void saveData()
        {
            PlayerSettings.productName = this.getDataInput("projectName");
            config.ProjectConf.Appid = this.getDataInput("appid");
            config.ProjectConf.CDN = this.getDataInput("cdn");
            config.ProjectConf.assetLoadType = this.getDataPop("assetLoadType");
            config.ProjectConf.compressDataPackage = this.getDataCheckbox("compressDataPackage");
            config.ProjectConf.VideoUrl = this.getDataInput("videoUrl");
            config.ProjectConf.Orientation = (M233ScreenOritation)this.getDataPop("orientation");
            config.ProjectConf.DST = this.getDataInput("dst");
            config.ProjectConf.bundleHashLength = int.Parse(this.getDataInput("bundleHashLength"));
            config.ProjectConf.bundlePathIdentifier = this.getDataInput("bundlePathIdentifier");
            config.ProjectConf.bundleExcludeExtensions = this.getDataInput("bundleExcludeExtensions");
            config.ProjectConf.preloadFiles = this.getDataInput("preloadFiles");
            config.CompileOptions.DevelopBuild = this.getDataCheckbox("developBuild");
            config.CompileOptions.ScriptDebugging = this.getDataCheckbox("scriptDebugging");
            config.CompileOptions.AutoProfile = this.getDataCheckbox("autoProfile");
            config.CompileOptions.ScriptOnly = this.getDataCheckbox("scriptOnly");
            config.CompileOptions.Il2CppOptimizeSize = this.getDataCheckbox("il2CppOptimizeSize");
            config.CompileOptions.profilingFuncs = this.getDataCheckbox("profilingFuncs");
            config.CompileOptions.ProfilingMemory = this.getDataCheckbox("profilingMemory");
            config.CompileOptions.DeleteStreamingAssets = this.getDataCheckbox("deleteStreamingAssets");
            config.CompileOptions.CleanBuild = this.getDataCheckbox("cleanBuild");
            config.CompileOptions.CustomNodePath = this.getDataInput("customNodePath");
            config.CompileOptions.Webgl2 = this.getDataCheckbox("webgl2");
            config.CompileOptions.enableIOSPerformancePlus = this.getDataCheckbox("iOSPerformancePlus");
            config.CompileOptions.fbslim = this.getDataCheckbox("fbslim");
            config.ProjectConf.bgImageSrc = this.getDataInput("bgImageSrc");
            config.ProjectConf.isCoverviewCustomized = this.getDataCheckbox("isCoverviewCustomized");
            config.ProjectConf.MemorySize = getInt("memorySize");
            config.ProjectConf.HideAfterCallMain = this.getDataCheckbox("hideAfterCallMain");
            config.ProjectConf.dataFileSubPrefix = this.getDataInput("dataFileSubPrefix");
            config.ProjectConf.maxStorage = int.Parse(this.getDataInput("maxStorage"));
            config.ProjectConf.defaultReleaseSize = int.Parse(this.getDataInput("defaultReleaseSize"));
            config.ProjectConf.texturesHashLength = int.Parse(this.getDataInput("texturesHashLength"));
            config.ProjectConf.texturesPath = this.getDataInput("texturesPath");
            config.ProjectConf.needCacheTextures = this.getDataCheckbox("needCacheTextures");
            config.ProjectConf.loadingBarWidth = int.Parse(this.getDataInput("loadingBarWidth"));
            config.ProjectConf.needCheckUpdate = this.getDataCheckbox("needCheckUpdate");
            config.ProjectConf.disableHighPerformanceFallback = this.getDataCheckbox("disableHighPerformanceFallback");
            config.CompileOptions.autoAdaptScreen = this.getDataCheckbox("autoAdaptScreen");
            config.CompileOptions.showMonitorSuggestModal = this.getDataCheckbox("showMonitorSuggestModal");
            config.CompileOptions.enableProfileStats = this.getDataCheckbox("enableProfileStats");
            config.CompileOptions.enableRenderAnalysis = this.getDataCheckbox("enableRenderAnalysis");
            config.CompileOptions.brotliMT = this.getDataCheckbox("brotliMT");

            // config.AutoUploadOnBuild = this.getDataCheckbox("AutoUploadOnBuild");
            config.ProjectConf.buildVersion = this.getDataInput("buildVersion");
            config.ProjectConf.buildDescription = this.getDataInput("buildDescription");
        }

        public string getDataInput(string target)
        {
            if (this.formInputData.ContainsKey(target))
                return this.formInputData[target];
            return "";
        }

        internal int getDataPop(string target)
        {
            if (this.formIntPopupData.ContainsKey(target))
                return this.formIntPopupData[target];
            return 0;
        }

        public bool getDataCheckbox(string target)
        {
            if (this.formCheckboxData.ContainsKey(target))
                return this.formCheckboxData[target];
            return false;
        }

        public int getInt(string target)
        {
            string input = getDataInput(target);

            if (string.IsNullOrEmpty(input) || !int.TryParse(input, out int value))
            {
                Debug.LogError($"输入的 {target} 不能为空");
                return 0;
            }

            return value;
        }

        public void setData(string target, string value)
        {
            if (formInputData.ContainsKey(target))
            {
                formInputData[target] = value;
            }
            else
            {
                formInputData.Add(target, value);
            }
        }

        public void setData(string target, bool value)
        {
            if (formCheckboxData.ContainsKey(target))
            {
                formCheckboxData[target] = value;
            }
            else
            {
                formCheckboxData.Add(target, value);
            }
        }

        public void setData(string target, int value)
        {
            if (formIntPopupData.ContainsKey(target))
            {
                formIntPopupData[target] = value;
            }
            else
            {
                formIntPopupData.Add(target, value);
            }
        }

#if TUANJIE_2022_3_OR_NEWER
        public void formCDNInput(string target, string label)
        {
            if (!formInputData.ContainsKey(target))
            {
                formInputData[target] = "";
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
            GUILayout.Label(label, GUILayout.Width(140));
            formInputData[target] = GUILayout.TextField(formInputData[target], GUILayout.MaxWidth(EditorGUIUtility.currentViewWidth - 305));
            // davidray: todo
            // if (GUILayout.Button(new GUIContent("同步自UOS CDN"), GUILayout.Width(110)))
            // {
            //     m_UpdateCDN = true;
            // }
            GUILayout.EndHorizontal();
        }
#endif

        public void formInput(string target, string label, string help = null)
        {
            if (!formInputData.ContainsKey(target))
            {
                formInputData[target] = "";
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
            if (help == null)
            {
                GUILayout.Label(label, GUILayout.Width(140));
            }
            else
            {
                GUILayout.Label(new GUIContent(label, help), GUILayout.Width(140));
            }

            formInputData[target] = GUILayout.TextField(formInputData[target], GUILayout.MaxWidth(EditorGUIUtility.currentViewWidth - 195));
            GUILayout.EndHorizontal();
        }

        public void formIntPopup(string target, string label, string[] options, int[] values)
        {
            if (!formIntPopupData.ContainsKey(target))
            {
                formIntPopupData[target] = 0;
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
            GUILayout.Label(label, GUILayout.Width(140));
            formIntPopupData[target] = EditorGUILayout.IntPopup(formIntPopupData[target], options, values, GUILayout.MaxWidth(EditorGUIUtility.currentViewWidth - 195));
            GUILayout.EndHorizontal();
        }

        public void formCheckbox(string target, string label, string help = null, bool disable = false, Action<bool> setting = null)
        {
            if (!formCheckboxData.ContainsKey(target))
            {
                formCheckboxData[target] = false;
            }

            GUILayout.BeginHorizontal();
            EditorGUI.BeginDisabledGroup(disable);
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
            if (help == null)
            {
                GUILayout.Label(label, GUILayout.Width(140));
            }
            else
            {
                GUILayout.Label(new GUIContent(label, help), GUILayout.Width(140));
            }

            formCheckboxData[target] = EditorGUILayout.Toggle(disable ? false : formCheckboxData[target]);

            if (setting != null)
            {
                EditorGUILayout.LabelField("", GUILayout.Width(10));
                // 配置按钮
                if (GUILayout.Button(new GUIContent("设置"), GUILayout.Width(40), GUILayout.Height(18)))
                {
                    setting?.Invoke(true);
                }

                EditorGUILayout.LabelField("", GUILayout.MinWidth(10));
            }

            EditorGUI.EndDisabledGroup();

            if (setting == null)
                EditorGUILayout.LabelField(string.Empty);
            GUILayout.EndHorizontal();
        }

        public void UpdateWebGL2()
        {
            // Global PlayerSettings
            ColorSpace colorSpace = PlayerSettings.colorSpace;

            GraphicsDeviceType[] apis = PlayerSettings.GetGraphicsAPIs(EditorUserBuildSettings.activeBuildTarget);
            bool isAutomatic = PlayerSettings.GetUseDefaultGraphicsAPIs(EditorUserBuildSettings.activeBuildTarget);

            // Dont allow automatic
            if (isAutomatic && colorSpace == ColorSpace.Linear)
            {
                config.CompileOptions.Webgl2 = true;
                this.setData("webgl2", config.CompileOptions.Webgl2);
            }


#if TUANJIE_1_6_OR_NEWER
            bool isWebGL1 = apis.Contains(GraphicsDeviceType.OpenGLES2);
            if (isWebGL1 && colorSpace == ColorSpace.Linear)
            {
                Debug.LogError("WebGL1 does not support Linear color space. Please switch to Gamma color space.");
                return;
            }

            // enable by default?
            config.CompileOptions.Webgl2 = !isWebGL1;
            this.setData("webgl2", config.CompileOptions.Webgl2);

            if (apis.Contains(GraphicsDeviceType.Metal))
            {
                config.CompileOptions.enableIOSPerformancePlusMetal = true;
                this.setData("iOSPerformancePlusMetal", config.CompileOptions.enableIOSPerformancePlusMetal);

                if (apis.Length == 1)
                {
                    Debug.LogWarning("Warning: Your build only contains Metal Graphics API, it would be failed to run on Android Hosts and iOS Hosts which do not support Metal API Streaming.");
                }
            }
            else
            {
                config.CompileOptions.enableIOSPerformancePlusMetal = false;
                this.setData("iOSPerformancePlusMetal", config.CompileOptions.enableIOSPerformancePlusMetal);
                if (apis.Length <= 0)
                {
                    Debug.LogError("Please choose a Graphics API in PlayerSettings.");
                }
                else if (apis.Length > 1)
                {
                    Debug.LogError("WebGL2 and WebGL1 Graphics APIs should not be chosen together.");
                }
            }
#else
            if (apis.Length == 1)
            {
                bool isWebGL1 = apis.Contains(GraphicsDeviceType.OpenGLES2);
                if (isWebGL1 && colorSpace == ColorSpace.Linear)
                {
                    Debug.LogError("WebGL1 does not support Linear color space. Please switch to Gamma color space.");
                    return;
                }

                config.CompileOptions.Webgl2 = !isWebGL1;
                this.setData("webgl2", config.CompileOptions.Webgl2);
            }
            else
            {
                Debug.LogError("Please choose between WebGL1 and WebGL2");
            }
#endif
        }

        public void OnDisable()
        {
            EditorUtility.SetDirty(config);
        }

        internal void OnSettingsGUI(bool showBuildPath = false)
        {
            this.loadData();
            loadingIcon = AssetDatabase.LoadAssetAtPath<Texture>(this.getDataInput("bgImageSrc"));
            scrollRoot = EditorGUILayout.BeginScrollView(scrollRoot);

            foldBaseInfo = EditorGUILayout.Foldout(foldBaseInfo, "233小游戏");
            if (foldBaseInfo)
            {
                EditorGUILayout.BeginVertical("frameBox", GUILayout.ExpandWidth(true));

                var appid = this.getDataInput("appid");
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
                GuiUtil.DrawGameIDField();
                appid = GUILayout.TextField(appid, GUILayout.MaxWidth(EditorGUIUtility.currentViewWidth - 195));
                if (appid == "")
                {
                    var lastRect = GUILayoutUtility.GetLastRect();

                    GUIStyle hintStyle = new GUIStyle(GUI.skin.label);
                    hintStyle.fontSize = 12;
                    Color32 hintColor = new Color32(0x74, 0x74, 0x74, 255);
                    hintStyle.normal.textColor = hintColor;
                    hintStyle.hover.textColor = hintColor;
                    hintStyle.wordWrap = true;
                    GUI.Label(lastRect, "使用默认GameID，点击修改", hintStyle);
                }

                this.setData("appid", appid);
                GUILayout.EndHorizontal();

                if (showBuildPath)
                {
                    GUILayout.BeginHorizontal();
                    var dst = this.getDataInput("dst");
                    EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
                    GUILayout.Label("导出路径", GUILayout.Width(140));
                    dst = GUILayout.TextField(dst, GUILayout.MaxWidth(EditorGUIUtility.currentViewWidth - 270));
                    if (GUILayout.Button(new GUIContent("打开"), GUILayout.Width(40)))
                    {
                        if (!dst.Trim().Equals(string.Empty))
                        {
                            EditorUtility.RevealInFinder(dst);
                        }

                        GUIUtility.ExitGUI();
                    }

                    if (GUILayout.Button(new GUIContent("选择"), GUILayout.Width(40)))
                    {
                        var dstPath = EditorUtility.SaveFolderPanel("选择你的游戏导出目录", string.Empty, string.Empty);
                        if (dstPath != string.Empty)
                        {
                            dst = dstPath;
                        }
                    }

                    this.setData("dst", dst);
                    GUILayout.EndHorizontal();
                }

                GuiUtil.DrawDescription();

                GUILayout.BeginHorizontal();
                string targetBg = "bgImageSrc";
                EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
                loadingIcon = (Texture)EditorGUILayout.ObjectField("启动背景图", loadingIcon, typeof(Texture2D), false);
                var currentBgSrc = AssetDatabase.GetAssetPath(loadingIcon);
                if (!string.IsNullOrEmpty(currentBgSrc) && currentBgSrc != this.getDataInput(targetBg))
                {
                    this.setData(targetBg, currentBgSrc);
                    this.setData("isCoverviewCustomized", true);
                    this.saveData();
                }

                GUILayout.EndHorizontal();

                this.formIntPopup("assetLoadType", "首包资源加载方式", new[] { "CDN", "小游戏包内" }, new[] { 0, 1 });
                this.formCheckbox("compressDataPackage", "压缩首包资源(?)", "将首包资源Brotli压缩, 降低资源大小. 注意: 首次启动耗时可能会增加200ms, 仅推荐使用小游戏分包加载时节省包体大小使用");
                this.formIntPopup("orientation", "游戏方向", new[] { "纵向", "横向" }, new[] { 0, 1 });
                
#if TUANJIE_2022_3_OR_NEWER
                this.formCDNInput("cdn", "CDN地址");
#else
                this.formInput("cdn", "CDN地址");
#endif
                this.formInput("buildVersion", "*版本");
                this.formInput("buildDescription", "描述");
                this.formInput("memorySize", "预分配堆大小", "单位MB，预分配内存值，超休闲游戏256/中轻度496/重度游戏768，需预估游戏最大UnityHeap值以防止内存自动扩容带来的峰值尖刺。");
                this.formCheckbox("iOSPerformancePlus", "IOSHighPerformance+", "是否在iOS平台使用 Tuanjie 233小游戏的高性能+渲染方案，有助于提升渲染兼容性、降低WebContent进程内存。");
                // this.formCheckbox("AutoUploadOnBuild", "自动上传至宿主平台", "请先到https://ersansantuanjie.cn网站下载Connect APP并扫码体验小游戏。查看用户手册。");
                EditorGUILayout.EndVertical();
            }

            foldDebugOptions = EditorGUILayout.Foldout(foldDebugOptions, "调试编译选项");
            if (foldDebugOptions)
            {
                EditorGUILayout.BeginVertical("frameBox", GUILayout.ExpandWidth(true));
                this.formCheckbox("developBuild", "Development Build");
                this.formCheckbox("autoProfile", "Auto connect Profiler", disable: !this.getDataCheckbox("developBuild"));
                this.formCheckbox("scriptDebugging", "Script Debugging", disable: !this.getDataCheckbox("developBuild"));
                this.formCheckbox("scriptOnly", "Scripts Only Build");
#if TUANJIE_2022_3_OR_NEWER
                bool UseIL2CPP = PlayerSettings.GetScriptingBackend(BuildTargetGroup.WeixinMiniGame) == ScriptingImplementation.IL2CPP;
#else
                bool UseIL2CPP = true;
#endif
                this.formCheckbox("il2CppOptimizeSize", "Il2Cpp Optimize Size(?)",
                    "对应于Il2CppCodeGeneration选项，勾选时使用OptimizeSize(默认推荐)，生成代码小15%左右，取消勾选则使用OptimizeSpeed。游戏中大量泛型集合的高频访问建议OptimizeSpeed，在使用HybridCLR等第三方组件时只能用OptimizeSpeed。(Dotnet Runtime模式下该选项无效)",
                    !UseIL2CPP);
                this.formCheckbox("profilingFuncs", "Profiling Funcs");
                this.formCheckbox("profilingMemory", "Profiling Memory");
                GuiUtil.DrawWebGl2();
                this.formCheckbox("deleteStreamingAssets", "Clear Streaming Assets");
                this.formCheckbox("cleanBuild", "Clean WebGL Build");
                this.formCheckbox("showMonitorSuggestModal", "显示优化建议弹窗");
                EditorGUILayout.EndVertical();
            }

            foldInstantGame = EditorGUILayout.Foldout(foldInstantGame, "Instant Game - AutoStreaming");
            if (foldInstantGame)
            {
                EditorGUILayout.BeginVertical("frameBox", GUILayout.ExpandWidth(true));
                this.formInput("bundlePathIdentifier", "Bundle Path Identifier");
                this.formInput("dataFileSubPrefix", "Data File Sub Prefix");

                EditorGUILayout.BeginHorizontal();
                EditorGUILayout.LabelField(string.Empty);
                if (GUILayout.Button(new GUIContent("了解Instant Game AutoStreaming", ""), EditorStyles.linkLabel))
                {
                    Application.OpenURL("https://docs.unity.cn/cn/tuanjiemanual/Manual/AutoStreamingIntro.html");
                }

                EditorGUILayout.EndHorizontal();
                EditorGUILayout.EndVertical();
            }

            EditorGUILayout.EndScrollView();

            this.saveData();
        }
    }

    public class GuiUtil
    {
        public static string m_AppIdDocLink = "https://ersansantuanjie.cn/help/docs/quickstart/create-game";
        private static Texture2D questionMarkIcon;

        public static void DrawGameIDField()
        {
            if (GUILayout.Button(new GUIContent("Game ID", "请登录https://ersansantuanjie.cn控制台查看您的Game ID。点击查看用户手册"), EditorStyles.label,
                    GUILayout.Width(140)))
            {
                Application.OpenURL(m_AppIdDocLink);
            }

            if (questionMarkIcon == null)
            {
                questionMarkIcon = GetQuestionMarkIcon();
            }

            var lastRect = GUILayoutUtility.GetLastRect();
            GUI.Label(
                new Rect(lastRect.x + lastRect.width - 5.5f * lastRect.height, lastRect.y - lastRect.height * 0.15f, lastRect.height * 1.3f,
                    lastRect.height * 1.3f), questionMarkIcon);
        }

        public static Texture2D GetQuestionMarkIcon()
        {
            return AssetDatabase.LoadAssetAtPath<Texture2D>(
                EditorGUIUtility.isProSkin
                    ? "Packages/cn.tuanjie.minihost/Texture/question_mark_white.png"
                    : "Packages/cn.tuanjie.minihost/Texture/question_mark_black.png"
            );
        }

        public static void DrawDescription()
        {
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
            GUILayout.Label("233小游戏宿主是一款移动端应用程序，为小游戏提供运行环境，并提供了更高的时钟精度、更强大的调试和性能分析能力。");
            GUILayout.EndHorizontal();
        }

        public static void DrawWebGl2()
        {
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField(string.Empty, GUILayout.Width(10));
            EditorGUI.BeginDisabledGroup(true);
            GUILayout.Label(new GUIContent("WebGL2.0(beta)(?)", "是否启用 WebGL2，目前需要在 Player Settings 的 Graphics APIs 中手动选择 WebGL 2"), GUILayout.Width(140));
            EditorGUILayout.Toggle(false, GUILayout.Width(20));
            EditorGUI.EndDisabledGroup();
            GUILayout.EndHorizontal();
        }
    }
}