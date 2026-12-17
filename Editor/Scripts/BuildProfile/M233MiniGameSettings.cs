#if TUANJIE_1_5_OR_NEWER
using UnityEditor.Build.Profile;
using UnityEngine;
using UnityEditor;
using System.Collections.Generic;


namespace m233.editor
{
    public class M233MiniGameSettings: MiniGameSettings
    {
        public M233ProjectConf ProjectConf;
        public SDKOptions SDKOptions;
        public CompileOptions CompileOptions;
        public List<string> PlayerPrefsKeys = new List<string>();
        public FontOptions FontOptions;

        public bool AutoUploadOnBuild = true;
    
        public M233MiniGameSettings(MiniGameSettingsEditor editor) : base(editor)
        {
        }

        public M233EditorScriptObject ToM233EditorScriptObject()
        {
            var scriptObject = ScriptableObject.CreateInstance<M233EditorScriptObject>();
    
            // Export uses a resolved build path without changing the serialized profile settings.
            scriptObject.ProjectConf = JsonUtility.FromJson<M233ProjectConf>(JsonUtility.ToJson(this.ProjectConf));
            scriptObject.SDKOptions = this.SDKOptions;
            scriptObject.CompileOptions = this.CompileOptions;
            scriptObject.PlayerPrefsKeys = new List<string>(this.PlayerPrefsKeys);
            scriptObject.FontOptions = this.FontOptions;
            // scriptObject.AutoUploadOnBuild = this.AutoUploadOnBuild;

            return scriptObject;
        }

    }
}
#endif
