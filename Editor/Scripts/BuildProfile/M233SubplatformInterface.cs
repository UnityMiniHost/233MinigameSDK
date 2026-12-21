#if TUANJIE_1_5_OR_NEWER
using System;
using System.Linq;
using UnityEditor;
using UnityEditor.Build.Profile;
using UnityEngine;
using UnityEngine.Rendering;
using System.IO;

namespace m233.editor
{
    [InitializeOnLoad]
    public static class RegisterM233SubplatformInterface
    {
        static RegisterM233SubplatformInterface()
        {
            MiniGameSubplatformManager.RegisterSubplatform(new M233SubplatformInterface());
        }
    }

    public class M233SubplatformInterface: MiniGameSubplatformInterface
    {
        public override string GetSubplatformName()
        {
            return "MetaApp233:233乐园";
        }

        public override MiniGameSettings GetSubplatformSettings()
        {
            return new M233MiniGameSettings(new M233MiniGameSettingsEditor());
        }
        
        public override string GetSubplatformLink()
        {
            return "https://doc.233leyuan.com/";
        }

        public override string GetSubplatformTooltip()
        {
            return "点击查看更多关于233乐园";
        }
        
        private static bool MiniGameHostBuildPreprocess(BuildProfile buildProfile)
        {
            // Check GFX API and Color Space
            if (buildProfile != null)
            {
                PlayerSettings playerSettings = buildProfile.playerSettings;
                M233MiniGameSettings settings = buildProfile.miniGameSettings as M233MiniGameSettings;

                // Global PlayerSettings
                ColorSpace colorSpace = PlayerSettings.colorSpace;
                GraphicsDeviceType[] apis = PlayerSettings.GetGraphicsAPIs(buildProfile.buildTarget);
                bool isAutomatic = PlayerSettings.GetUseDefaultGraphicsAPIs(buildProfile.buildTarget);

                if (playerSettings != null)
                {
                    // BuildProfile PlayerSettings Override
                    colorSpace = PlayerSettings.GetColorSpace_Internal(playerSettings);
                    apis = PlayerSettings.GetGraphicsAPIs_Internal(playerSettings, buildProfile.buildTarget);
                    isAutomatic = PlayerSettings.GetUseDefaultGraphicsAPIs_Internal(playerSettings, buildProfile.buildTarget);
                }

                // Dont allow automatic
                if (isAutomatic && colorSpace == ColorSpace.Linear && settings!=null)
                {
                    settings.CompileOptions.Webgl2 = true;
                }

#if TUANJIE_1_6_OR_NEWER
                if (settings != null)
                {
                    bool isWebGL1 = apis.Contains(GraphicsDeviceType.OpenGLES2);
                    if (isWebGL1 && colorSpace == ColorSpace.Linear)
                    {
                        Debug.LogError("WebGL1 does not support Linear color space. Please switch to Gamma color space.");
                        return false;
                    }
                    settings.CompileOptions.Webgl2 = !isWebGL1;

                    if (apis.Contains(GraphicsDeviceType.Metal))
                    {
                        settings.CompileOptions.enableIOSPerformancePlusMetal = true;
                        if (apis.Length == 1)
                        {
                            Debug.LogWarning("Warning: Your build only contains Metal Graphics API, it would be failed to run on Android Hosts and iOS Hosts which do not support Metal API Streaming.");
                        }
                    }
                    else
                    {
                        settings.CompileOptions.enableIOSPerformancePlusMetal = false;
                        if (apis.Length <= 0)
                        {
                            Debug.LogError("Please choose a Graphics API in PlayerSettings.");
                            return false;
                        }
                        else if (apis.Length > 1)
                        {
                            Debug.LogError("WebGL2 and WebGL1 Graphics APIs should not be chosen together.");
                            return false;
                        }
                    }
                    return true;
                }

                return false;
#else
                if (apis.Length == 1 && settings!=null)
                {
                    bool isWebGL1 = apis.Contains(GraphicsDeviceType.OpenGLES2);
                    if (isWebGL1 && colorSpace == ColorSpace.Linear)
                    {
                        Debug.LogError("WebGL1 does not support Linear color space. Please switch to Gamma color space.");
                        return false;
                    }
                    settings.CompileOptions.Webgl2 = !isWebGL1;
                }
                else
                {
                    Debug.LogError("Please choose between WebGL1 and WebGL2");
                    return false;
                }

                return true;
#endif
            }
            else
            {
                throw new InvalidOperationException("Build profile has not been initialized.");
            }
        }

        public override BuildMiniGameError Build(BuildProfile profile)
        {
            return BuildMiniGameError.Unknown;
        }

        public override BuildMiniGameError Build(BuildProfile profile, BuildOptions options)
        {
            bool preprocessSuccess = MiniGameHostBuildPreprocess(profile);
            if (!preprocessSuccess)
            {
                return BuildMiniGameError.PlayerBuildFailed;
            }
            
            M233MiniGameSettings settings = profile.miniGameSettings as M233MiniGameSettings;
            if (settings is null)
            {
                Debug.LogError("M233MiniGameSettings is null");
                return BuildMiniGameError.PlayerBuildFailed;
            }

            if (settings.ProjectConf.assetLoadType == 0 && string.IsNullOrWhiteSpace(settings.ProjectConf.CDN))
            {
                Debug.LogError("首包资源选择 CDN 加载时，CDN 地址不能为空。请填写 CDN 地址，或将首包资源加载方式切换为“小游戏包内”。");
                return BuildMiniGameError.PlayerBuildFailed;
            }

            var buildPath = profile.buildPath;
            if (string.IsNullOrWhiteSpace(buildPath))
            {
                Debug.LogError("Build Path is empty!");
                return BuildMiniGameError.PlayerBuildFailed;
            }

            var selection = Selection.objects;
            M233EditorScriptObject config = settings.ToM233EditorScriptObject();
            try
            {
                config.ProjectConf.DST = buildPath;

                if (string.IsNullOrEmpty(config.ProjectConf.buildVersion) && string.IsNullOrEmpty(Application.version))
                {
                    Debug.LogError("版本不能为空。请填写版本，或者在 Player Settings 中填写 Version.");
                    return BuildMiniGameError.PlayerBuildFailed;
                }
                
                config.buildOptions = options;
                var exportResult = M233ConvertCore.DoExport(config);
                if (exportResult != M233ConvertCore.M233ExportError.SUCCEED)
                {
                    Debug.LogError($"DoExport failed with error: {exportResult}");
                    return BuildMiniGameError.PlayerBuildFailed;
                }

                var zipped = Path.Combine(config.ProjectConf.DST, "game.zip");
                UnityUtil.ZipGame(zipped, Path.Combine(config.ProjectConf.DST, "minigame"));
                // davidray: todo
                // if (settings.AutoUploadOnBuild)
                // {
                //     UploadWindow.ShowWindow(zipped);
                // }
                return BuildMiniGameError.Succeeded;
            }
            finally
            {
                Selection.objects = selection;
                UnityEngine.Object.DestroyImmediate(config);
            }
        }
    }
}
#endif
