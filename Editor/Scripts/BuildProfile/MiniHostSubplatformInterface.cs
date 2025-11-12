#if TUANJIE_1_5_OR_NEWER
using System;
using System.Linq;
using UnityEditor;
using UnityEditor.Build.Profile;
using UnityEngine;
using UnityEngine.Rendering;
using System.IO;

namespace ersansan.editor
{
    [InitializeOnLoad]
    public static class RegisterMiniHostSubplatformInterface
    {
        static RegisterMiniHostSubplatformInterface()
        {
            MiniGameSubplatformManager.RegisterSubplatform(new MiniHostSubplatformInterface());
        }
    }

    public class MiniHostSubplatformInterface: MiniGameSubplatformInterface
    {
        public override string GetSubplatformName()
        {
            return "MiniHost:小游戏宿主";
        }

        public override MiniGameSettings GetSubplatformSettings()
        {
            return new MiniHostMiniGameSettings(new MiniHostMiniGameSettingsEditor());
        }
        
        public override string GetSubplatformLink()
        {
            return "https://ersansantuanjie.cn/help/docs/welcome";
        }

        public override string GetSubplatformTooltip()
        {
            return "点击查看更多关于233小游戏";
        }
        
        private static bool MiniGameHostBuildPreprocess(BuildProfile buildProfile)
        {
            // Check GFX API and Color Space
            if (buildProfile != null)
            {
                PlayerSettings playerSettings = buildProfile.playerSettings;
                MiniHostMiniGameSettings settings = buildProfile.miniGameSettings as MiniHostMiniGameSettings;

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
            
            MiniHostMiniGameSettings settings = profile.miniGameSettings as MiniHostMiniGameSettings;
            if (settings is not null)
            {
                var selection = Selection.objects;
                ESSEditorScriptObject config = settings.ToESSEditorScriptObject();
                
                if (string.IsNullOrEmpty(config.ProjectConf.buildVersion) && string.IsNullOrEmpty(Application.version))
                {
                    Debug.LogError("版本不能为空。请填写版本，或者在 Player Settings 中填写 Version.");
                    return BuildMiniGameError.PlayerBuildFailed;
                }
                
                config.buildOptions = options;
                if (ESSConvertCore.DoExport(config) == ESSConvertCore.ESSExportError.SUCCEED)
                {
                    var zipped = Path.Combine(settings.ProjectConf.DST, "game.zip");
                    UnityUtil.ZipGame(zipped, Path.Combine(settings.ProjectConf.DST, "minigame"));
                    // davidray: todo
                    // if (settings.AutoUploadOnBuild)
                    // {
                    //     UploadWindow.ShowWindow(zipped);
                    // }
                }
                Selection.objects = selection;
            }
            else
            {
                Debug.Log("miniHostMiniGameSettingsEditor is null");
            }
            return BuildMiniGameError.Succeeded;
        }
    }
}
#endif