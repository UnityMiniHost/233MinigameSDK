#if TUANJIE_1_5_OR_NEWER
using UnityEditor.Build.Profile;
using UnityEngine;
using UnityEditor;
using System.Collections.Generic;


namespace ersansan.editor
{
    public class MiniHostMiniGameSettings: MiniGameSettings
    {
        public ESSProjectConf ProjectConf;
        public SDKOptions SDKOptions;
        public CompileOptions CompileOptions;
        public List<string> PlayerPrefsKeys = new List<string>();
        public FontOptions FontOptions;

        public bool AutoUploadOnBuild = true;
    
        public MiniHostMiniGameSettings(MiniGameSettingsEditor editor) : base(editor)
        {
        }

        public ESSEditorScriptObject ToESSEditorScriptObject()
        {
            var scriptObject = ScriptableObject.CreateInstance<ESSEditorScriptObject>();
    
            scriptObject.ProjectConf = this.ProjectConf;
            scriptObject.SDKOptions = this.SDKOptions;
            scriptObject.CompileOptions = this.CompileOptions;
            scriptObject.PlayerPrefsKeys = new List<string>(this.PlayerPrefsKeys);
            scriptObject.FontOptions = this.FontOptions;
            scriptObject.AutoUploadOnBuild = this.AutoUploadOnBuild;

            return scriptObject;
        }

    }
}
#endif
