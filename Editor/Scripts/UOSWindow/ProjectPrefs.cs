using UnityEditor;

internal static class ProjectPrefs
{
    public static void SetInt(string key, int value)
    {
        EditorUserSettings.SetConfigValue(key, value.ToString());
    }

    public static int GetInt(string key, int defaultValue = 0)
    {
        var str = EditorUserSettings.GetConfigValue(key);
        return int.TryParse(str, out int val) ? val : defaultValue;
    }

    public static void SetBool(string key, bool value)
    {
        SetInt(key, value ? 1 : 0);
    }

    public static bool GetBool(string key, bool defaultValue = false)
    {
        return GetInt(key, defaultValue ? 1 : 0) == 1;
    }

    public static void SetString(string key, string value)
    {
        EditorUserSettings.SetConfigValue(key, value ?? "");
    }

    public static string GetString(string key, string defaultValue = "")
    {
        var str = EditorUserSettings.GetConfigValue(key);
        return string.IsNullOrEmpty(str) ? defaultValue : str;
    }
    
    public static bool HasKey(string key)
    {
        var value = EditorUserSettings.GetConfigValue(key);
        return !string.IsNullOrEmpty(value);
    }
}