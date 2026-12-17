using System.IO;
using UnityEditor;
using UnityEngine;

namespace m233.editor
{
    public class M233BuildWindow : EditorWindow
    {
        [MenuItem("233小游戏/构建", false, 10)]
        static void ShowWindow()
        {
            PackageUpdateManager.CheckUpdate();
            var win = GetWindow(typeof(M233BuildWindow), false, "构建233小游戏");
            win.minSize = new Vector2(750, 400);
            win.position = new Rect(100, 100, 750, 400);
            win.Show();
        }

        private void OnGUI()
        {
            M233BuildWindowHelper.OnSettingsGUI(true);
            OnBuildButtonGUI();
        }
        
        public void OnDisable()
        {
            M233BuildWindowHelper.OnDisable();
        }

        private void OnBuildButtonGUI()
        {
            GUILayout.BeginHorizontal();
            GUILayout.FlexibleSpace();
            var toBuild = GUILayout.Button(new GUIContent("生成并转换"), GUILayout.Width(100), GUILayout.Height(25));
            GUILayout.Space(20);
            GUILayout.EndHorizontal();
            GUILayout.Space(10);
            if (toBuild)
            {
                var selection = Selection.objects;                
                M233EditorScriptObject config = UnityUtil.GetEditorConf("minihost", "Assets/M233-WASM-SDK-V2/Editor/MiniGameConfig.asset");

                if (config.ProjectConf.assetLoadType == 0 && string.IsNullOrWhiteSpace(config.ProjectConf.CDN))
                {
                    Debug.LogError("首包资源选择 CDN 加载时，CDN 地址不能为空。请填写 CDN 地址，或将首包资源加载方式切换为“小游戏包内”。");
                    return;
                }
                
                if (string.IsNullOrEmpty(config.ProjectConf.buildVersion) && string.IsNullOrEmpty(Application.version))
                {
                    Debug.LogError("版本不能为空。请填写版本，或者在 Player Settings 中填写 Version.");
                    return;
                }

                config.buildOptions = UnityUtil.GetBuildOptions(config);
                M233BuildWindowHelper.UpdateWebGL2();
                if (M233ConvertCore.DoExport(config) == M233ConvertCore.M233ExportError.SUCCEED)
                {
                    var zipped = Path.Combine(config.ProjectConf.DST, "game.zip");
                    UnityUtil.ZipGame(zipped, Path.Combine(config.ProjectConf.DST, "minigame"));
                    // if (config.AutoUploadOnBuild)
                    // {
                    //     UploadWindow.ShowWindow(zipped);
                    // }
                }
                Selection.objects = selection;
                GUIUtility.ExitGUI();
            }
        }
    }
}
