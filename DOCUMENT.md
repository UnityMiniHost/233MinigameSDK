# 233小游戏 C# api 接口文档
## 系统
### M233.env

#### 功能描述
Gets 小游戏宿主提供了一个用户文件目录给开发者，开发者对这个目录有完全自由的读写权限。通过 M233.env.USER_DATA_PATH 可以获取到这个目录的路径。

### M233.CanIUse

#### 功能描述

判断当前基础库是否支持某个M233 API

例如想要判断当前基础库M233.ReportScene是否可用，可以用M233.CanIUse("ReportScene")来判断

#### 返回值

 bool

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  |


## cloud
### M233.cloud
#### 功能描述
Gets 云函数

## 初始化SDK

### M233.InitSDK

#### 功能描述

初始化SDK

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<int\> | 初始化完毕后回调，请回调后再执行游戏主逻辑 |


## 数据上报

### M233.ReportGameStart

#### 功能描述

游戏开始运行时上报

### M233.ReportGameSceneError

#### 功能描述

上报游戏自定义场景的错误信息

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| sceneId | int |  |
| errorType | int | 错误类型, 取值范围0-10000 |
| errStr | string | 错误信息 |
| extJsonStr | string | 上报的额外信息，json序列化字符串 |


### M233.WriteLog

#### 功能描述

向日志管理器中写log

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| str | string | log信息 |


### M233.WriteWarn

#### 功能描述

向日志管理器中写warn

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| str | string | warn信息 |


### M233.HideLoadingPage

### M233.PreloadConcurrent

#### 功能描述

控制预载并发数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| count | int | 并发数，取值范围[1, 10] |


### M233.ReportUserBehaviorBranchAnalytics

#### 功能描述

用于分支相关的UI组件（一般是按钮）相关事件的上报，事件目前有曝光、点击两种

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| branchId | string | 分支ID，在「小程序管理后台」获取 |
| branchDim | string | 自定义维度 |
| eventType | int | 事件类型，1：曝光； 2：点击 |


## 本地存储

### M233.StorageSetIntSync

#### 功能描述
同步设置int型数据存储

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  |
| value | int |  |


### M233.StorageGetIntSync

#### 功能描述
同步获取之前设置过的int型数据

#### 返回值

 int，异常的和空时候会返回默认值

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 键名 |
| defaultValue | int | 默认值 |


### M233.StorageSetStringSync

#### 功能描述
同步设置string型数据存储

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  |
| value | string |  |


### M233.StorageGetStringSync
#### 功能描述
同步获取之前设置过的string型数据

#### 返回值

 string，异常的和空时候会返回默认值

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 键名 |
| defaultValue | string | 默认值 |


### M233.StorageSetFloatSync

#### 功能描述

同步设置float型数据存储


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  键名 |
| value | float | 数值 |


### M233.StorageGetFloatSync

#### 功能描述
同步获取之前设置过的float型数据


#### 返回值

 float，异常的和空时候会返回默认值

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 键名 |
| defaultValue | float | 默认值 |


### M233.StorageDeleteAllSync

#### 功能描述
同步删除所有数据

### M233.StorageDeleteKeySync

#### 功能描述
同步删除对应一个key的数据

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 键名 |


### M233.StorageHasKeySync

#### 功能描述
判断一个key是否有值

#### 返回值

 bool，true：有，false：没有

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  键名 |


## 用户信息

### M233.CreateUserInfoButton

#### 功能描述

创建用户信息按钮,这里是在屏幕上额外创建一块透明区域，其为点击区域，用户点击后，就会请求用户授权获取用户信息。游戏中的该区域最好为按钮区域，这样就能看起来用户是在点击游戏中的按钮

#### 返回值

 M233UserInfoButton

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| x | int | x 左上角横坐标（以屏幕左上角为0） |
| y | int | y 左上角纵坐标（以屏幕左上角为0） |
| width | int | 区域宽度 |
| height | int | 区域高度 |
| lang | string | 显示用户信息的语言 可取（en,zh_CN,zh_TW）的一个 |
| withCredentials | bool | 是否带上登录态信息。当 withCredentials 为 true 时，要求此前有调用过 login 且登录态尚未过期，此时返回的数据会包含 encryptedData, iv 等敏感信息；当 withCredentials 为 false 时，不要求有登录态，返回的数据不包含 encryptedData, iv 等敏感信息。 |


## 分享转发

### M233.OnShareAppMessage

#### 功能描述

监听用户点击右上角菜单的「转发」按钮时触发的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| defaultParam | M233ShareAppMessageParam | 默认的设置内容 |
| action | Action\<Action\<M233ShareAppMessageParam\>\> | 用户点击右上角菜单的「转发」按钮时触发的事件的回调函数，请在回调后三秒内，触发 Action<M233ShareAppMessageParam>返回设置的内容,否则会使用 defaultParam |


## 广告

### M233.CreateBannerAd

#### 功能描述

banner 广告组件。banner 广告组件是一个原生组件，层级比普通组件高。banner 广告组件默认是隐藏的，需要调用 BannerAd.show() 将其显示。banner 广告会根据开发者设置的宽度进行等比缩放，缩放后的尺寸将通过 BannerAd.onResize() 事件中提供。

#### 返回值

 M233BannerAd，对banner广告做操作的对象

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233CreateBannerAdParam | param各字段说明详见M233CreateBannerAdParam |


### M233.CreateFixedBottomMiddleBannerAd

#### 功能描述

这个方法提供一个固定在底部,且固定高度，且水平居中的bannerAd,此方法不需要再手动监听OnResize事件调整位置了

#### 返回值

 M233BannerAd，对banner广告做操作的对象

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| adUnitId | string | 广告单元 id |
| adIntervals | int | 广告自动刷新的间隔时间，单位为秒，参数值必须大于等于30（该参数不传入时 Banner 广告不会自动刷新） |
| height | int | 要固定的高度 |


### M233.CreateRewardedVideoAd

#### 功能描述

激励视频广告

#### 返回值

 M233RewardedVideoAd，广告操作对象

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233CreateRewardedVideoAdParam |  |


### M233.CreateInterstitialAd

#### 功能描述

创建插屏广告组件

#### 返回值

 M233InterstitialAd，广告操作对象

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233CreateInterstitialAdParam |  |


### M233.CreateCustomAd

#### 功能描述

创建原生模板广告组件

#### 返回值

 M233CustomAd，广告操作对象

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233CreateCustomAdParam |  |


## 游戏对局回放

### M233.GetGameRecorder

#### 功能描述



需要客户端： 安卓>=`8.0.28`，目前只支持安卓

获取全局唯一的游戏画面录制对象

#### 返回值

 M233GameRecorder

## 相机

### M233.CreateCamera

#### 功能描述

创建相机

#### 返回值

 M233Camera

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | CreateCameraOption |  |


## 录音

### M233.GetRecorderManager

#### 功能描述

获取**全局唯一**的录音管理器 RecorderManager

#### 返回值

 M233RecorderManager

## 社交组件

### M233.CreateMiniGameChat

#### 返回值

 M233Chat

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| options | M233ChatOptions |  |


## 上传文件

### M233.UploadFile

#### 功能描述

将本地资源上传到服务器。客户端发起一个 HTTPS POST 请求，其中 `content-type` 为 `multipart/form-data`。

#### 返回值

 M233UploadTask

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UploadFileOption |  |


## 文件

### M233.GetFileSystemManager

#### 功能描述

获取全局唯一的文件管理器

```cs
// 在本地用户文件目录下创建一个文件 share.jpg,文件名可以自己随便取，写入内容为图片二进制内容 bytes

var fs = M233.GetFileSystemManager();
fs.WriteFileSync(M233.env.USER_DATA_PATH+"/share.jpg", bytes);
```

#### 返回值

 M233FileSystemManager

## 开放数据域，关系链，排行榜这一类

### M233.GetOpenDataContext

#### 功能描述

获取开放数据域

#### 返回值

 M233OpenDataContext，开放数据域对象

### M233.ShowOpenData

#### 功能描述

展示开放数据域

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| texture | Texture | 用来占位的纹理，前端绘制的开放域数据会自动替换这一纹理，因为客户顿纹理映射倒立问题，这一纹理请设置rotationX为180才能正常展示。 |
| x | int | 占位对应屏幕左上角横坐标 |
| y | int | 占位对应屏幕左上角纵坐标，注意左上角为（0，0） |
| width | int | 占位对应的宽度 |
| height | int | 占位对应的高度 |


### M233.HideOpenData

#### 功能描述

关闭开放数据域

## 音频

### M233.CreateInnerAudioContext

#### 功能描述

InnerAudioContext 实例，可通过 M233.CreateInnerAudioContext 接口获取实例。注意，音频播放过程中，可能被系统中断，可通过 M233.OnAudioInterruptionBegin、M233.OnAudioInterruptionEnd事件来处理这种情况。

#### 返回值

 M233InnerAudioContext

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | InnerAudioContextParam |  |


### M233.PreDownloadAudios

#### 功能描述

音频为网络请求，可能会有延迟，所以可以先调用这个接口预先下载音频缓存到本地，避免延迟

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| pathList | string[] | 音频的地址数组,如 { "Assets/Audio/0.wav", "Assets/Audio/1.wav" } |
| action | Action\<int\> | 全部音频下载完成后回调，返回码为0表示下载完成 |


## 视频

### M233.CreateVideo

#### 功能描述

创建视频

#### 返回值

 M233Video

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233CreateVideoParam |  |


## 性能

### M233.GetTotalMemorySize

#### 功能描述

获取当前UnityHeap总内存(峰值)

#### 返回值

 uint

### M233.GetTotalStackSize

#### 功能描述

获取当前UnityHeap Stack大小

#### 返回值

 uint

### M233.GetStaticMemorySize

#### 功能描述

获取当前UnityHeap静态内存

#### 返回值

 uint

### M233.GetDynamicMemorySize

#### 功能描述

获取当前UnityHeap动态内存

#### 返回值

 uint

### M233.GetUsedMemorySize

#### 功能描述

获取当前UnityHeap动态内存

#### 返回值

 uint

### M233.GetUnAllocatedMemorySize

#### 功能描述

获取当前UnityHeap动态内存

#### 返回值

 uint

### M233.LogUnityHeapMem

#### 功能描述

打印UnityHeap内存

## M233AssetBundle

### M233.GetBundleNumberInMemory

#### 功能描述

获取当前AssetBundle在JS内存中的数量

#### 返回值

 uint

### M233.GetBundleNumberOnDisk

#### 功能描述

获取当前AssetBundle在磁盘中不可清理的数量

#### 返回值

 uint

### M233.GetBundleSizeInMemory

#### 功能描述

获取当前AssetBundle在JS内存中的体积

#### 返回值

 uint

### M233.GetBundleSizeOnDisk

#### 功能描述

获取当前AssetBundle在磁盘中不可清理的体积

#### 返回值

 uint

### M233.OpenProfileStats

#### 功能描述

打开性能面板

### M233.ProfilingMemoryDump

#### 功能描述

ProfilingMemory内存Dump

## 调试

### M233.LogManagerDebug

#### 功能描述

写 debug 日志

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| str | string |  |


### M233.LogManagerInfo

#### 功能描述

写 info 日志

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| str | string |  |


### M233.LogManagerLog

#### 功能描述

写 log 日志

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| str | string |  |


### M233.LogManagerWarn

#### 功能描述

写 warn 日志

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| str | string |  |


## 云测试

### M233.IsCloudTest

#### 功能描述

是否小游戏云测试环境

#### 返回值

 bool

## 清理文件缓存

### M233.CleanAllFileCache

#### 功能描述

游戏异常时，使用本接口清理资源缓存

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<bool\> |  |


### M233.CleanFileCache

#### 功能描述

当空间不足时，清理指定大小缓存，按文件最近访问时间排序

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fileSize | int | 需要清理的文件大小，单位bytes |
| action | Action\<ReleaseResult\> |  |


### M233.RemoveFile

#### 功能描述

删除指定文件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 需要清理的文件路径，支持完整路径，也支持StreamingAssets/filepath格式 |
| action | Action\<bool\> |  |


### M233.PluginCachePath
#### 功能描述
Gets bundle、纹理等自动缓存的目录

### M233.GetCachePath

#### 功能描述

获取文件的本地缓存路径，若无缓存，可进行预下载

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| url | string |  |


### M233.OnLaunchProgress

#### 功能描述

获取启动loader的启动数据

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<LaunchEvent\> |  |


### M233.UncaughtException

## 交互

### M233.CreateGameClubButton

#### 功能描述

创建游戏圈按钮

#### 返回值

 M233GameClubButton

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233CreateGameClubButtonParam |  |


## 隐私协议弹窗

### M233.OnNeedPrivacyAuthorization

#### 功能描述

该接口将**启用自定义弹窗**，同时对onNeedPrivacyAuthorization事件进行监听，当需要用户授权弹窗时会触发，可以通过调用resolve函数，对授权事件进行上报。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<string\> |  |


### M233.PrivacyAuthorizeResolve

#### 功能描述

由于C#侧无法直接返回JS绑定函数，所以新增一个API专门用于在M233.OnNeedPrivacyAuthorization的回调内调用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | PrivacyAuthorizeResolveOption |  |


## 插件配置

### M233.SetDataCDN

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |


### M233.SetPreloadList

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| paths | string[] |  |


### M233.GetM233Font

#### 功能描述

获取文件的本地缓存路径，若无缓存，可进行预下载

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fallbackUrl | string | 系统字体不可用时，游戏自己提供的ttf文件地址 |
| callback | Action\<Font\> | 字体资源回调 |


## 启动剧情交互相关

### M233.GetLaunchOperaHandler

#### 返回值

 M233LaunchOpera

## Touch

### M233.OnTouchCancel

#### 功能描述

监听触点失效事件

**注意**

- 在 Windows/Mac 设备上，将会由鼠标事件转义而成。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OffTouchCancel

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OnTouchEnd

#### 功能描述

监听触摸结束事件

**注意**

- 在 Windows/Mac 设备上，将会由鼠标事件转义而成。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OffTouchEnd

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OnTouchMove

#### 功能描述

监听触点移动事件

**注意**

- 在 Windows/Mac 设备上，将会由鼠标事件转义而成。

- 在 Windows/Mac 设备上并处于鼠标锁定状态时，touchMove 事件将会随着鼠标滑动持续触发。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OffTouchMove

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OnTouchStart

#### 功能描述

监听开始触摸事件

**注意**

- 在 Windows/Mac 设备上，将会由鼠标事件转义而成。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


### M233.OffTouchStart

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnTouchStartListenerResult\> |  |


## TCPSocket

### M233.CreateTCPSocket

#### 功能描述

创建一个 TCP Socket 实例。

**连接限制**

- 允许与局域网内的非本机 IP 通信

- 允许与配置过的服务器域名通信，)

- 禁止与以下端口号连接：`1024 以下` `1099` `1433` `1521` `1719` `1720` `1723` `2049` `2375` `3128` `3306` `3389` `3659` `4045` `5060` `5061` `5432` `5984` `6379` `6000` `6566` `7001` `7002` `8000-8100` `8443` `8888` `9200` `9300` `10051` `10080` `11211` `27017` `27018` `27019`

- 每 5 分钟内最多创建 20 个 TCPSocket

#### 返回值

 M233TCPSocket

## UDPSocket

### M233.CreateUDPSocket

#### 功能描述

创建一个 UDP Socket 实例。

#### 返回值

 M233UDPSocket

### M233.OnBLECharacteristicValueChange

#### 功能描述

监听蓝牙低功耗设备的特征值变化事件。必须先调用 notifyBLECharacteristicValueChange 接口才能接收到设备推送的 notification。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLECharacteristicValueChangeListenerResult\> |  |


### M233.OffBLECharacteristicValueChange

## 陀螺仪

### M233.StartGyroscope

#### 功能描述

开始监听陀螺仪数据。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartGyroscopeOption |  |


### M233.StopGyroscope

#### 功能描述

停止监听陀螺仪数据。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopGyroscopeOption |  |


### M233.OnGyroscopeChange

#### 功能描述

监听陀螺仪数据变化事件。频率根据 startGyroscope() 停止监听。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnGyroscopeChangeListenerResult\> |  |


### M233.OffGyroscopeChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnGyroscopeChangeListenerResult\> |  |


### M233.SetDevicePixelRatio

#### 功能描述

设置分辨率

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| ratio | double |  |

## 其它功能

### M233.AddCard

#### 功能描述

小游戏宿主SDK对外暴露的API

#### 功能描述

批量添加卡券。只有通过认证的小程序或文化互动类目的小游戏才能使用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | AddCardOption |  |


### M233.AuthPrivateMessage

#### 功能描述

验证私密消息。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | AuthPrivateMessageOption |  |


### M233.Authorize

#### 功能描述

提前向用户发起授权请求。调用后会立刻弹窗询问用户是否同意授权小程序使用某项功能或获取用户的某些数据，但不会实际调用对应接口。如果用户之前已经同意授权，则不会出现弹窗，直接返回成功。

**注意事项**

- 小游戏内使用 `Authorize({scope: "scope.userInfo"})`，不会弹出授权窗口，请使用 CreateUserInfoButton

- 需要授权 `scope.userFuzzyLocation` 时必须配置地理位置用途说明。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | AuthorizeOption |  |


### M233.CheckIsAddedToMyMiniProgram

#### 功能描述

检查小程序是否被添加至 「我的小程序」

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CheckIsAddedToMyMiniProgramOption |  |


### M233.CheckSession

#### 功能描述

通过 Login 接口获得的用户登录态拥有一定的时效性。用户越久未使用小程序，用户登录态越有可能失效。反之如果用户一直在使用小程序，则用户登录态一直保持有效。具体时效逻辑由小游戏宿主维护，对开发者透明。开发者只需要调用 CheckSession 接口检测当前用户登录态是否有效。

登录态过期后开发者可以再调用 Login 获取新的用户登录态。调用成功说明当前 session_key 未过期，调用失败说明 session_key 已过期。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CheckSessionOption |  |


### M233.ChooseImage

#### 功能描述

从本地相册选择图片或使用相机拍照。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ChooseImageOption |  |


### M233.ChooseMedia

#### 功能描述

拍摄或从手机相册中选择图片或视频。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ChooseMediaOption |  |


### M233.ChooseMessageFile

#### 功能描述

从客户端会话选择文件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ChooseMessageFileOption |  |


### M233.CloseBLEConnection

#### 功能描述

断开与蓝牙低功耗设备的连接。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CloseBLEConnectionOption |  |


### M233.CloseBluetoothAdapter

#### 功能描述

关闭蓝牙模块。调用该方法将断开所有已建立的连接并释放系统资源。建议在使用蓝牙流程后，与 OpenBluetoothAdapter 成对调用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CloseBluetoothAdapterOption |  |


### M233.CompressImage

#### 功能描述

压缩图片接口，可选压缩质量

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CompressImageOption |  |


### M233.CreateBLEConnection

#### 功能描述

连接蓝牙低功耗设备。

若小程序在之前已有搜索过某个蓝牙设备，并成功建立连接，可直接传入之前搜索获取的 deviceId 直接尝试连接该设备，无需再次进行搜索操作。

**注意**

- 请保证尽量成对的调用 CreateBLEConnection 和 CloseBLEConnection 接口。安卓如果重复调用 CreateBLEConnection 创建连接，有可能导致系统持有同一设备多个连接的实例，导致调用 `closeBLEConnection` 的时候并不能真正的断开与设备的连接。

- 蓝牙连接随时可能断开，建议监听 OnBLEConnectionStateChange 回调事件，当蓝牙设备断开时按需执行重连操作

- 若对未连接的设备或已断开连接的设备调用数据读写操作的接口，会返回 10006 错误，建议进行重连操作。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CreateBLEConnectionOption |  |


### M233.CreateBLEPeripheralServer

#### 功能描述

建立本地作为蓝牙低功耗外围设备的服务端，可创建多个。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CreateBLEPeripheralServerOption |  |


### M233.ExitMiniProgram

#### 功能描述

退出当前小程序。必须有点击行为才能调用成功。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ExitMiniProgramOption |  |


### M233.ExitVoIPChat

#### 功能描述

退出（销毁）实时语音通话

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ExitVoIPChatOption |  |


### M233.FaceDetect

#### 功能描述

~~人脸检测，使用前需要通过 InitFaceDetect 进行一次初始化，推荐使用相机接口返回的帧数据。~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | FaceDetectOption |  |


### M233.GetAvailableAudioSources

#### 功能描述

获取当前支持的音频输入源

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetAvailableAudioSourcesOption |  |


### M233.GetBLEDeviceCharacteristics

#### 功能描述

获取蓝牙低功耗设备某个服务中所有特征 (characteristic)。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBLEDeviceCharacteristicsOption |  |


### M233.GetBLEDeviceRSSI

#### 功能描述

获取蓝牙低功耗设备的信号强度 (Received Signal Strength Indication, RSSI)。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBLEDeviceRSSIOption |  |


### M233.GetBLEDeviceServices

#### 功能描述

获取蓝牙低功耗设备所有服务 (service)。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBLEDeviceServicesOption |  |


### M233.GetBLEMTU

#### 功能描述

获取蓝牙低功耗的最大传输单元。需在 CcreateBLEConnection 调用成功后调用。

**注意**

- 小程序中 MTU 为 ATT_MTU，包含 Op-Code 和 Attribute Handle 的长度，实际可以传输的数据长度为 `ATT_MTU - 3`

- iOS 系统中 MTU 为固定值；安卓系统中，MTU 会在系统协商成功之后发生改变，建议使用 OnBLEMTUChange 监听。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBLEMTUOption |  |


### M233.GetBackgroundFetchData

#### 功能描述

拉取 backgroundFetch 客户端缓存数据。

当调用接口时，若当次请求未结束，会先返回本地的旧数据（之前打开小程序时请求的），如果本地没有旧数据，安卓上会返回fail，不会等待请求完成，iOS上会返回success但fetchedData为空，也不会等待请求完成。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBackgroundFetchDataOption |  |


### M233.GetBackgroundFetchToken

#### 功能描述

获取设置过的自定义登录态。若无，则返回 fail。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBackgroundFetchTokenOption |  |


### M233.GetBatteryInfo

#### 功能描述

获取设备电量。同步 API GetBatteryInfoSync 在 iOS 上不可用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBatteryInfoOption |  |


### M233.GetBeacons

#### 功能描述

获取所有已搜索到的 Beacon 设备

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBeaconsOption |  |


### M233.GetBluetoothAdapterState

#### 功能描述

获取本机蓝牙适配器状态。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBluetoothAdapterStateOption |  |


### M233.GetBluetoothDevices

#### 功能描述

获取在蓝牙模块生效期间所有搜索到的蓝牙设备。包括已经和本机处于连接状态的设备。

**注意**

- 该接口获取到的设备列表为**蓝牙模块生效期间所有搜索到的蓝牙设备**，若在蓝牙模块使用流程结束后未及时调用 CloseBluetoothAdapter 释放资源，会存在调用该接口会返回之前的蓝牙使用流程中搜索到的蓝牙设备，可能设备已经不在用户身边，无法连接。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetBluetoothDevicesOption |  |


### M233.GetChannelsLiveInfo

#### 功能描述

获取视频号直播信息

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetChannelsLiveInfoOption |  |


### M233.GetChannelsLiveNoticeInfo

#### 功能描述

获取视频号直播预告信息

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetChannelsLiveNoticeInfoOption |  |


### M233.GetClipboardData

#### 功能描述

获取系统剪贴板的内容

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetClipboardDataOption |  |


### M233.GetConnectedBluetoothDevices

#### 功能描述

根据主服务 UUID 获取已连接的蓝牙设备。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetConnectedBluetoothDevicesOption |  |


### M233.GetExtConfig

#### 功能描述

~~获取 第三方平台 自定义的数据字段。~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetExtConfigOption | 详见 GetExtConfigOption 定义 |


### M233.GetFuzzyLocation

#### 功能描述

获取当前的模糊地理位置。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetFuzzyLocationOption | 详见 GetFuzzyLocationOption 定义 |


### M233.GetGameClubData

#### 功能描述

获取游戏圈数据。

**type说明**

| type取值 | 说明                                   | subKey  | GameClubDataByType.value |
| ------- | -------------------------------------- | -------- | -------- |
| 1   | 加入该游戏圈时间                            | 无需传入 | 秒级Unix时间戳 |
| 3   | 用户禁言状态                                | 无需传入  | 0：正常 1：禁言  |
| 4   | 当天(自然日)点赞贴子数                       | 无需传入  |  |
| 5   | 当天(自然日)评论贴子数                        | 无需传入  |  |
| 6   | 当天(自然日)发表贴子数                       | 无需传入  |  |
| 7   | 当天(自然日)发表视频贴子数                    | 无需传入  |  |
| 8   | 当天(自然日)赞官方贴子数                      | 无需传入  |  |
| 9   | 当天(自然日)评论官方贴子数                     | 无需传入  |  |
| 10   | 当天(自然日)发表到本圈子话题的贴子数           | 传入话题id，从mp-游戏圈话题管理处获取  |  |
**encryptedData 解密后得到的 GameClubData 的结构**

| 属性 | 类型 | 说明                                   |
| ------- | ------- | -------------------------------------- |
|  dataList   | Array<GameClubDataByType> | 游戏圈相关数据的对象数组           |
**GameClubDataByType 的结构**

| 属性 | 类型 | 说明                                   |
| ------- |------- |  -------------------------------------- |
|  dataType   | number | 与输入的 dataType 一致          |
|  value   | number | 不同type返回的value含义不同，见type表格说明           |
#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetGameClubDataOption | 详见 GetGameClubDataOption 定义 |


### M233.GetGroupEnterInfo

#### 功能描述

获取小游戏宿主群聊场景下的小程序启动信息。群聊场景包括群聊小程序消息卡片、群待办、群工具。可用于获取当前群的 opengid。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetGroupEnterInfoOption | 详见 GetGroupEnterInfoOption 定义 |


### M233.GetInferenceEnvInfo

#### 功能描述

~~获取通用AI推理引擎版本。~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetInferenceEnvInfoOption | 详见 GetInferenceEnvInfoOption 定义 |


### M233.GetLocalIPAddress

#### 功能描述

获取局域网IP地址

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetLocalIPAddressOption | 详见 GetLocalIPAddressOption 定义 |


### M233.GetNetworkType

#### 功能描述

获取网络类型

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetNetworkTypeOption | 详见 GetNetworkTypeOption 定义 |


### M233.GetPrivacySetting

#### 功能描述

查询隐私授权情况。

**具体说明：**

1. 一定要调用 GetPrivacySetting 接口吗？

- 不是，GetPrivacySetting 只是一个辅助接口，可以根据实际情况选择使用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetPrivacySettingOption | 详见 GetPrivacySettingOption 定义 |


### M233.GetScreenBrightness

#### 功能描述

获取屏幕亮度

**说明**

- 若安卓系统设置中开启了自动调节亮度功能，则屏幕亮度会根据光线自动调整，该接口仅能获取自动调节亮度之前的值，而非实时的亮度值。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetScreenBrightnessOption | 详见 GetPrivacySettingOption 定义 |


### M233.GetScreenRecordingState

#### 功能描述

查询用户是否在录屏。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetScreenRecordingStateOption | 详见 GetScreenRecordingStateOption 定义 |


### M233.GetSetting

#### 功能描述

获取用户的当前设置。**返回值中只会出现小程序已经向用户请求过的权限**。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetSettingOption | 详见 GetSettingOption 定义  |


### M233.GetShareInfo

#### 功能描述

获取转发详细信息（主要是获取群ID）。 从群聊内的小程序消息卡片打开小程序时，调用此接口才有效。推荐用 GetGroupEnterInfo 替代此接口。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetShareInfoOption | 详见 GetShareInfoOption 定义 |


### M233.GetStorageInfo

#### 功能描述

异步获取当前storage的相关信息。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetStorageInfoOption | 详见 GetStorageInfoOption 定义 |


### M233.GetSystemInfo

#### 功能描述

获取系统信息。**由于历史原因，getSystemInfo 是异步的调用格式，但是是同步返回，需要异步获取系统信息请使用 GetSystemInfoAsync。**

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetSystemInfoOption | 详见 GetSystemInfoOption 定义 |


### M233.GetSystemInfoAsync

#### 功能描述

异步获取系统信息。需要一定的小游戏宿主客户端版本支持，在不支持的客户端上，会使用同步实现来返回。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetSystemInfoAsyncOption | 详见 GetSystemInfoAsyncOption 定义 |


### M233.GetUserInfo

#### 功能描述

获取用户信息。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetUserInfoOption | 详见 GetUserInfoOption 定义 |


### M233.GetUserInteractiveStorage

#### 功能描述

获取当前用户互动型托管数据对应 key 的数据。该接口需要用户授权。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetUserInteractiveStorageOption |  详见 GetUserInteractiveStorageOption 定义 |


### M233.GetWeRunData

#### 功能描述

获取用户过去三十一天小游戏宿主运动步数。需要先调用 Login 接口。步数信息会在用户主动进入小程序时更新。

stepInfoList 中，每一项结构如下：

| 属性 | 类型 | 说明 |
| --- | ---- | --- |
| timestamp | number | 时间戳，表示数据对应的时间 |
| step | number | 小游戏宿主运动步数 |
#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetWeRunDataOption | 详见 GetWeRunDataOption 定义 |


### M233.HideKeyboard

#### 功能描述

隐藏键盘

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | HideKeyboardOption | 详见 HideKeyboardOption 定义 |


### M233.HideLoading

#### 功能描述

隐藏 loading 提示框

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | HideLoadingOption | 详见 HideLoadingOption 定义 |


### M233.HideShareMenu

#### 功能描述

隐藏当前页面的转发按钮

**注意事项**

- "shareAppMessage"表示“发送给朋友”按钮，"shareTimeline"表示“分享到朋友圈”按钮

- 隐藏“发送给朋友”按钮时必须同时隐藏“分享到朋友圈”按钮，隐藏“分享到朋友圈”按钮时则允许不隐藏“发送给朋友”按钮

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | HideShareMenuOption | 详见 HideShareMenuOption 定义 |


### M233.HideToast

#### 功能描述

隐藏消息提示框

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | HideToastOption | 详见 HideToastOption 定义 |


### M233.InitFaceDetect

#### 功能描述

~~初始化人脸检测~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | InitFaceDetectOption | 详见 InitFaceDetectOption 定义 |


### M233.IsBluetoothDevicePaired

#### 功能描述

查询蓝牙设备是否配对，仅安卓支持。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | IsBluetoothDevicePairedOption | 详见 IsBluetoothDevicePairedOption 定义 |


### M233.JoinVoIPChat

#### 功能描述

加入 (创建) 实时语音通话，调用前需要用户授权 `scope.record`，若房间类型为视频房间需要用户授权 `scope.camera`。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | JoinVoIPChatOption | 详见 JoinVoIPChatOption 定义 |


### M233.Login

#### 功能描述

调用接口获取登录凭证（code）。通过凭证进而换取用户登录态信息，包括用户在当前小程序的唯一标识（openid）、小游戏宿主开放平台账号下的唯一标识（unionid，若当前小程序已绑定到小游戏宿主开放平台账号）及本次登录的会话密钥（session_key）等。用户数据的加解密通讯需要依赖会话密钥完成。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | LoginOption | 详见 LoginOption 定义 |


### M233.MakeBluetoothPair

#### 功能描述

蓝牙配对接口，仅安卓支持。

通常情况下（需要指定 `pin` 码或者密码时）系统会接管配对流程，直接调用 CreateBLEConnection 即可。该接口只应当在开发者不想让用户手动输入 `pin` 码且真机验证确认可以正常生效情况下用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | MakeBluetoothPairOption | 详见 MakeBluetoothPairOption 定义 |


### M233.NavigateToMiniProgram

#### 功能描述

打开另一个小程序

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | NavigateToMiniProgramOption | 详见 NavigateToMiniProgramOption 定义 |


### M233.NotifyBLECharacteristicValueChange

#### 功能描述

启用蓝牙低功耗设备特征值变化时的 notify 功能，订阅特征。注意：必须设备的特征支持 notify 或者 indicate 才可以成功调用。

另外，必须先启用 NotifyBLECharacteristicValueChange 才能监听到设备 `characteristicValueChange` 事件

**注意**

- 订阅操作成功后需要设备主动更新特征的 value，才会触发 OnBLECharacteristicValueChange 回调。

- 安卓平台上，在本接口调用成功后立即调用 WriteBLECharacteristicValue 接口，在部分机型上会发生 10008 系统错误

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | NotifyBLECharacteristicValueChangeOption | 详见 NotifyBLECharacteristicValueChangeOption 定义 |


### M233.OpenAppAuthorizeSetting

#### 功能描述

跳转系统小游戏宿主授权管理页

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenAppAuthorizeSettingOption | 详见 OpenAppAuthorizeSettingOption 定义  |


### M233.OpenBluetoothAdapter

#### 功能描述

初始化蓝牙模块。iOS 上开启主机/从机（外围设备）模式时需分别调用一次，并指定对应的 `mode`。

**object.fail 回调函数返回的 state 参数（仅 iOS）**

| 状态码 | 说明   |
| ------ | ------ |
| 0      | 未知   |
| 1      | 重置中 |
| 2      | 不支持 |
| 3      | 未授权 |
| 4      | 未开启 |
**注意**

- 其他蓝牙相关 API 必须在 OpenBluetoothAdapter 调用之后使用。否则 API 会返回错误（errCode=10000）。

- 在用户蓝牙开关未开启或者手机不支持蓝牙功能的情况下，调用 OpenBluetoothAdapter会返回错误（errCode=10001），表示手机蓝牙功能不可用。此时小程序蓝牙模块已经初始化完成，可通过 OnBluetoothAdapterStateChange 监听手机蓝牙状态的改变，也可以调用蓝牙模块的所有API。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenBluetoothAdapterOption | 详见 OpenBluetoothAdapterOption 定义 |


### M233.OpenCard

#### 功能描述

查看小游戏宿主卡包中的卡券。只有通过 认证 的小程序或文化互动类目的小游戏才能使用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenCardOption | 详见 OpenCardOption 定义 |


### M233.OpenChannelsActivity

#### 功能描述

打开视频号视频

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenChannelsActivityOption | 详见 OpenChannelsActivityOption 定义 |


### M233.OpenChannelsEvent

#### 功能描述

打开视频号活动页

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenChannelsEventOption | 详见 OpenChannelsEventOption 定义 |


### M233.OpenChannelsLive

#### 功能描述

打开视频号直播

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenChannelsLiveOption | 详见 OpenChannelsLiveOption 定义 |


### M233.OpenChannelsUserProfile

#### 功能描述

打开视频号主页

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenChannelsUserProfileOption | 详见 OpenChannelsUserProfileOption 定义 |


### M233.OpenCustomerServiceChat

#### 功能描述

打开小游戏宿主客服，页面产生点击事件（例如 button 上 bindtap 的回调中）后才可调用。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenCustomerServiceChatOption | 详见 OpenCustomerServiceChatOption 定义 |


### M233.OpenCustomerServiceConversation

#### 功能描述

进入客服会话。要求在用户发生过至少一次 touch 事件后才能调用。后台接入方式与小程序一致，

**注意事项**

- 在客服会话内点击小程序消息卡片进入小程序时，不能通过 OnShow 或 GetEnterOptionsSync 等接口获取启动路径和参数，而是应该通过 OpenCustomerServiceConversation 接口的 success 回调获取启动路径和参数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenCustomerServiceConversationOption |详见 OpenCustomerServiceConversationOption 定义  |


### M233.OpenPrivacyContract

#### 功能描述

~~跳转至隐私协议页面。~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenPrivacyContractOption | 详见 OpenPrivacyContractOption 定义 |


### M233.OpenSetting

#### 功能描述

~~调起客户端小程序设置界面，返回用户设置的操作结果。**设置界面只会出现小程序已经向用户请求过的权限**。~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenSettingOption | 详见 OpenSettingOption 定义 |


### M233.OpenSystemBluetoothSetting

#### 功能描述

跳转系统蓝牙设置页。仅支持安卓。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenSystemBluetoothSettingOption | 详见 OpenSystemBluetoothSettingOption 定义 |


### M233.PreviewImage

#### 功能描述

在新页面中全屏预览图片。预览的过程中用户可以进行保存图片、发送给朋友等操作。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | PreviewImageOption | 详见 PreviewImageOption 定义 |


### M233.PreviewMedia

#### 功能描述

预览图片和视频。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | PreviewMediaOption | 详见 PreviewMediaOption 定义 |


### M233.ReadBLECharacteristicValue

#### 功能描述

读取蓝牙低功耗设备特征值的二进制数据。注意：必须设备的特征支持 read 才可以成功调用。

**注意**

- 并行调用多次会存在读失败的可能性。

- 接口读取到的信息需要在 onBLECharacteristicValueChange 方法注册的回调中获取。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReadBLECharacteristicValueOption | 详见 ReadBLECharacteristicValueOption 定义 |


### M233.RemoveStorage

#### 功能描述

从本地缓存中移除指定 key。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RemoveStorageOption | 详见 RemoveStorageOption 定义 |


### M233.RemoveUserCloudStorage

#### 功能描述

删除用户托管数据当中对应 key 的数据。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RemoveUserCloudStorageOption | 详见 RemoveUserCloudStorageOption 定义 |


### M233.ReportScene

#### 功能描述

用于游戏启动阶段的自定义场景上报。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReportSceneOption | 详见 ReportSceneOption 定义 |


### M233.RequestMidasFriendPayment

#### 功能描述

~~发起米大师支付~~ 

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequestMidasFriendPaymentOption | 详见 RequestMidasFriendPaymentOption 定义 |


### M233.RequestMidasPayment

#### 功能描述

~~发起米大师支付~~ 

mock，无法使用

**buyQuantity 限制说明**

购买游戏币的时候，buyQuantity 不可任意填写。需满足 buyQuantity * 游戏币单价 = 限定的价格等级。如：游戏币单价为 0.1 元，一次购买最少数量是 10。

有效价格等级如下：

| 价格等级（单位：人民币） |
|----------------------|
| 1 |
| 3 |
| 6 |
| 8 |
| 12 |
| 18 |
| 25 |
| 30 |
| 40 |
| 45 |
| 50 |
| 60 |
| 68 |
| 73 |
| 78 |
| 88 |
| 98 |
| 108 |
| 118 |
| 128 |
| 148 |
| 168 |
| 188 |
| 198 |
| 328 |
| 648 |
| 998 |
| 1998 |
| 2998 |
#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequestMidasPaymentOption | 详见 RequestMidasPaymentOption 定义 |


### M233.RequestSubscribeMessage

#### 功能描述

调起客户端小游戏订阅消息界面，返回用户订阅消息的操作结果。当用户勾选了订阅面板中的“总是保持以上选择，不再询问”时，模板消息会被添加到用户的小游戏设置页，通过 getSetting 接口可获取用户对相关模板消息的订阅状态。

**注意事项**

- 一次性模板 id 和永久模板 id 不可同时使用。

- 低版本基础库2.4.4~2.8.3 已支持订阅消息接口调用，仅支持传入一个一次性 tmplId / 永久 tmplId。

- 户发生点击行为或者发起支付回调后，才可以调起订阅消息界面。

- 开发版和体验版小游戏将禁止使用模板消息 fomrId。

- 一次授权调用里，每个tmplId对应的模板标题不能存在相同的，若出现相同的，只保留一个。

**错误码**

| errCode | errMsg                                                 | 说明                                                           |
| ------- | ------------------------------------------------------ | -------------------------------------------------------------- |
| 10001   | TmplIds can't be empty                                 | 参数传空了                                                     |
| 10002   | Request list fail                                       | 网络问题，请求消息列表失败                                     |
| 10003   | Request subscribe fail                                 | 网络问题，订阅请求发送失败                                     |
| 10004   | Invalid template id                                    | 参数类型错误                                                   |
| 10005   | Cannot show subscribe message UI                       | 无法展示 UI，一般是小游戏这个时候退后台了导致的                |
| 20001   | No template data return, verify the template id exist  | 没有模板数据，一般是模板 ID 不存在 或者和模板类型不对应 导致的 |
| 20002   | Templates type must be same                            | 模板消息类型 既有一次性的又有永久的                            |
| 20003   | Templates count out of max bounds                      | 模板消息数量超过上限                                           |
| 20004   | The main switch is switched off                        | 用户关闭了主开关，无法进行订阅                                 |
| 20005   | This mini program was banned from subscribing messages | 小游戏被禁封                                                   |
#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequestSubscribeMessageOption | 详见 RequestSubscribeMessageOption 定义 |


### M233.RequestSubscribeSystemMessage

#### 功能描述

调起小游戏系统订阅消息界面，返回用户订阅消息的操作结果。当用户勾选了订阅面板中的“总是保持以上选择，不再询问”时，模板消息会被添加到用户的小游戏设置页，通过 getSetting 接口可获取用户对相关模板消息的订阅状态。

**注意事项**

- 需要在 touchend 事件的回调中调用。

- 系统订阅消息只需要订阅一次，永久有效。

**错误码**

| errCode | errMsg                                                 | 说明                                                           |
| ------- | ------------------------------------------------------ | -------------------------------------------------------------- |
| 10001   | TmplIds can't be empty                                 | 参数传空了                                                     |
| 10002   | Request list fail                                       | 网络问题，请求消息列表失败                                     |
| 10003   | Request subscribe fail                                 | 网络问题，订阅请求发送失败                                     |
| 10004   | Invalid template id                                    | 参数类型错误                                                   |
| 10005   | Cannot show subscribe message UI                       | 无法展示 UI，一般是小游戏这个时候退后台了导致的                |
| 20004   | The main switch is switched off                        | 用户关闭了主开关，无法进行订阅                                 |
| 20005   | This mini program was banned from subscribing messages | 小游戏被禁封                                                   |
#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequestSubscribeSystemMessageOption | 详见 RequestSubscribeSystemMessageOption 定义 |


### M233.RequirePrivacyAuthorize

#### 功能描述

模拟隐私接口调用，并触发隐私弹窗逻辑。

**具体说明：**

1. 调用 requirePrivacyAuthorize() 时：

- 1. 如果用户之前已经同意过隐私授权，会立即返回success回调，不会触发 onNeedPrivacyAuthorization 事件。

- 2. 如果用户之前没有授权过，并且开发者注册了 onNeedPrivacyAuthorization() 事件监听，就会立即触发 onNeedPrivacyAuthorization 事件，然后开发者在 onNeedPrivacyAuthorization 回调中弹出自定义隐私授权弹窗，用户点了同意后开发者调用 onNeedPrivacyAuthorization 的回调接口 resolve({ event: 'agree' })，会触发 requirePrivacyAuthorize 的 success 回调。用户点击拒绝授权后开发者调用 onNeedPrivacyAuthorization 的回调接口 resolve({ event: 'disagree' }) 的话，会触发 requirePrivacyAuthorize 的 fail 回调。

- 3. 如果用户之前没有授权过，并且开发者没有注册 onNeedPrivacyAuthorization() 事件监听，就会立即弹出平台提供的统一隐私授权弹窗，用户点了同意之后，会触发 requirePrivacyAuthorize 的 success 回调，用户点了拒绝后会触发 requirePrivacyAuthorize 的 fail 回调。

- 4. 基于上述特性，开发者可以在调用任何真实隐私接口之前调用 requirePrivacyAuthorize 接口来模拟隐私接口调用，并触发隐私弹窗（包括自定义弹窗或平台弹窗）逻辑。

2. 一定要调用 requirePrivacyAuthorize 接口吗？

- 不是，requirePrivacyAuthorize 只是一个辅助接口，可以根据实际情况选择使用。当开发者希望在调用隐私接口之前就主动弹出隐私弹窗时，就可以使用这个接口。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequirePrivacyAuthorizeOption | 详见 RequirePrivacyAuthorizeOption 定义 |


### M233.RestartMiniProgram

#### 功能描述

重启当前小程序

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RestartMiniProgramOption | 详见 RestartMiniProgramOption 定义 |


### M233.SaveFileToDisk

#### 功能描述

保存文件系统的文件到用户磁盘，仅在 PC 端支持

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SaveFileToDiskOption | 详见 SaveFileToDiskOption 定义 |


### M233.SaveImageToPhotosAlbum

#### 功能描述

保存图片到系统相册。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SaveImageToPhotosAlbumOption | 详见 SaveImageToPhotosAlbumOption 定义 |


### M233.ScanCode

#### 功能描述

调起客户端扫码界面进行扫码

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ScanCodeOption | 详见 ScanCodeOption 定义  |


### M233.SetBLEMTU

#### 功能描述

协商设置蓝牙低功耗的最大传输单元 (Maximum Transmission Unit, MTU)。需在 CreateBLEConnection 调用成功后调用。仅安卓系统 5.1 以上版本有效，iOS 因系统限制不支持。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetBLEMTUOption | 详见 SetBLEMTUOption 定义 |


### M233.SetBackgroundFetchToken

#### 功能描述

设置自定义登录态，在周期性拉取数据时带上，便于第三方服务器验证请求合法性

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetBackgroundFetchTokenOption | 详见 SetBackgroundFetchTokenOption 定义 |


### M233.SetClipboardData

#### 功能描述

设置系统剪贴板的内容。调用成功后，会弹出 toast 提示"内容已复制"，持续 1.5s

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetClipboardDataOption | 详见 SetClipboardDataOption 定义 |


### M233.SetDeviceOrientation

#### 功能描述

切换横竖屏。接口调用成功后会触发 onDeviceOrientationChange 事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetDeviceOrientationOption | 详见 SetDeviceOrientationOption 定义 |


### M233.SetEnableDebug

#### 功能描述

设置是否打开调试开关。此开关对正式版也能生效。

**Tips**

- 在正式版打开调试还有一种方法，就是先在开发版或体验版打开调试，再切到正式版就能看到vConsole。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetEnableDebugOption | 详见 SetEnableDebugOption 定义 |


### M233.SetInnerAudioOption

#### 功能描述

设置 InnerAudioContext 的播放选项。设置之后对当前小程序全局生效。

**注意事项**

- 为保证小游戏宿主整体体验，speakerOn 为 true 时，客户端会忽略 mixWithOthers 参数的内容，强制与其它音频互斥

- 不支持在播放音频的过程中切换为扬声器播放，开发者如需切换可以先暂停当前播放的音频并记录下当前暂停的时间点，然后切换后重新从原来暂停的时间点开始播放音频

- 目前 setInnerAudioOption 接口不兼容 createWebAudioContext 接口，也不兼容 createInnerAudioContext 开启 useWebAudioImplement 的情况，将在后续版本中支持

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetInnerAudioOption | 详见 SetInnerAudioOption 定义 |


### M233.SetKeepScreenOn

#### 功能描述

设置是否保持常亮状态。仅在当前小程序生效，离开小程序后设置失效。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetKeepScreenOnOption | 详见 SetKeepScreenOnOption 定义 |


### M233.SetMenuStyle

#### 功能描述

动态设置通过右上角按钮拉起的菜单的样式。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetMenuStyleOption | 详见 SetMenuStyleOption 定义 |


### M233.SetScreenBrightness

#### 功能描述

设置屏幕亮度

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetScreenBrightnessOption | 详见 SetScreenBrightnessOption 定义 |


### M233.SetStatusBarStyle

#### 功能描述

当在配置中设置 showStatusBarStyle 时，屏幕顶部会显示状态栏。此接口可以修改状态栏的样式。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetStatusBarStyleOption | 详见 GetStorageInfoOption 定义 |


### M233.SetUserCloudStorage

#### 功能描述SetStatusBarStyleOption

对用户托管数据进行写数据操作。允许同时写多组 KV 数据。

**托管数据的限制**

1. 每个openid所标识的小游戏宿主用户在每个游戏上托管的数据不能超过128个key-value对。

2. 上报的key-value列表当中每一项的key+value长度都不能超过1K(1024)字节。

3. 上报的key-value列表当中每一个key长度都不能超过128字节。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetUserCloudStorageOption | 详见 SetUserCloudStorageOption 定义 |


### M233.SetVisualEffectOnCapture

#### 功能描述

设置截屏/录屏时屏幕表现，仅支持在 Android 端调用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetVisualEffectOnCaptureOption | 详见 SetVisualEffectOnCaptureOption 定义 |


### M233.ShowActionSheet

#### 功能描述

显示操作菜单

**注意**

- Android 6.7.2 以下版本，点击取消或蒙层时，回调 fail, errMsg 为 "fail cancel"；

- Android 6.7.2 及以上版本 和 iOS 点击蒙层不会关闭模态弹窗，所以尽量避免使用「取消」分支中实现业务逻辑

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowActionSheetOption | 详见 ShowActionSheetOption 定义 |


### M233.ShowKeyboard

#### 功能描述

显示键盘

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowKeyboardOption | 详见 ShowKeyboardOption 定义 |


### M233.ShowLoading

#### 功能描述

显示 loading 提示框。需主动调用 hideLoading 才能关闭提示框

**注意**

- showLoading 同时只能显示一个

- showLoading 配对使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowLoadingOption | 详见 ShowLoadingOption 定义 |


### M233.ShowModal

#### 功能描述

显示模态对话框

**注意**

- Android 6.7.2 以下版本，点击取消或蒙层时，回调 fail, errMsg 为 "fail cancel"；

- Android 6.7.2 及以上版本 和 iOS 点击蒙层不会关闭模态弹窗，所以尽量避免使用「取消」分支中实现业务逻辑

- 自基础库 2.17.1 版本起，支持传入 editable 参数，显示带输入框的弹窗

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowModalOption | 详见 ShowModalOption 定义 |


### M233.ShowShareImageMenu

#### 功能描述

打开分享图片弹窗，可以将图片发送给朋友、收藏或下载

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowShareImageMenuOption | 详见 ShowShareImageMenuOption 定义 |


### M233.ShowShareMenu

#### 功能描述

显示当前页面的转发按钮

**注意事项**

- "shareAppMessage"表示“发送给朋友”按钮，"shareTimeline"表示“分享到朋友圈”按钮

- 显示“分享到朋友圈”按钮时必须同时显示“发送给朋友”按钮，显示“发送给朋友”按钮时则允许不显示“分享到朋友圈”按钮

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowShareMenuOption | 详见 ShowShareMenuOption 定义 |


### M233.ShowToast

#### 功能描述

显示消息提示框

**注意**

- showLoading 同时只能显示一个

- showToast 配对使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShowToastOption | 详见 ShowToastOption 定义 |


### M233.StartAccelerometer

#### 功能描述

开始监听加速度数据。

**注意**

- 根据机型性能、当前 CPU 与内存的占用情况，`interval` 的设置与实际 `onAccelerometerChange()` 回调函数的执行频率会有一些出入。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartAccelerometerOption | 详见 StartAccelerometerOption 定义 |


### M233.StartBeaconDiscovery

#### 功能描述

开始搜索附近的 Beacon 设备

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartBeaconDiscoveryOption | 详见 StartBeaconDiscoveryOption 定义 |


### M233.StartBluetoothDevicesDiscovery

#### 功能描述

开始搜寻附近的蓝牙外围设备。

**此操作比较耗费系统资源，请在搜索到需要的设备后及时调用 stopBluetoothDevicesDiscovery 停止搜索。**

**注意**

- 考虑到蓝牙功能可以间接进行定位，安卓 6.0 及以上版本，无定位权限或定位开关未打开时，无法进行设备搜索。这种情况下，安卓 8.0.16 前，接口调用成功但无法扫描设备；8.0.16 及以上版本，会返回错误。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartBluetoothDevicesDiscoveryOption | 详见 StartBluetoothDevicesDiscoveryOption 定义 |


### M233.StartCompass

#### 功能描述

开始监听罗盘数据

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartCompassOption | 详见 StartCompassOption 定义 |


### M233.StartDeviceMotionListening

#### 功能描述

开始监听设备方向的变化。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartDeviceMotionListeningOption | 详见 StartDeviceMotionListeningOption 定义 |


### M233.StopAccelerometer

#### 功能描述

停止监听加速度数据。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopAccelerometerOption | 详见 StopAccelerometerOption 定义 |


### M233.StopBeaconDiscovery

#### 功能描述

停止搜索附近的 Beacon 设备

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopBeaconDiscoveryOption | 详见 StopBeaconDiscoveryOption 定义 |


### M233.StopBluetoothDevicesDiscovery

#### 功能描述

停止搜寻附近的蓝牙外围设备。若已经找到需要的蓝牙设备并不需要继续搜索时，建议调用该接口停止蓝牙搜索。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopBluetoothDevicesDiscoveryOption | 详见 StopBluetoothDevicesDiscoveryOption 定义 |


### M233.StopCompass

#### 功能描述

停止监听罗盘数据

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopCompassOption | 详见 StopCompassOption 定义 |


### M233.StopDeviceMotionListening

#### 功能描述

停止监听设备方向的变化。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopDeviceMotionListeningOption | 详见 StopDeviceMotionListeningOption 定义 |


### M233.StopFaceDetect

#### 功能描述

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopFaceDetectOption | 详见 StopFaceDetectOption 定义 |


### M233.UpdateKeyboard

#### 功能描述

更新键盘输入框内容。只有当键盘处于拉起状态时才会产生效果

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UpdateKeyboardOption | 详见 UpdateKeyboardOption 定义 |


### M233.UpdateShareMenu

#### 功能描述

更新转发属性

**注意事项**

- bug：在iOS上，如果 withShareTicket 传了 true ，同时 isUpdatableMessage 传了 false，会导致 withShareTicket 失效。解决办法：当 withShareTicket 传了 true 的时候，isUpdatableMessage 传 true 或者不传都可以，但不要传 false。如果需要关掉动态消息设置，则另外单独调用一次 updateShareMenu({ isUpdatableMessage: false }) 即可。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UpdateShareMenuOption | 详见 UpdateShareMenuOption 定义 |


### M233.UpdateVoIPChatMuteConfig

#### 功能描述

更新实时语音静音设置

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UpdateVoIPChatMuteConfigOption | 详见 UpdateVoIPChatMuteConfigOption 定义 |


### M233.UpdateMinihostApp

#### 功能描述

更新客户端版本。当判断用户小程序所在客户端版本过低时，可使用该接口跳转到更新小游戏宿主页面。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UpdateMinihostAppOption | 详见 UpdateMinihostAppOption 定义 |


### M233.VibrateLong

#### 功能描述

使手机发生较长时间的振动（400 ms）

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | VibrateLongOption | 详见 VibrateLongOption 定义 |


### M233.VibrateShort

#### 功能描述

使手机发生较短时间的振动（15 ms）。仅在 iPhone `7 / 7 Plus` 以上及 Android 机型生效

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | VibrateShortOption | 详见 VibrateShortOption 定义 |


### M233.WriteBLECharacteristicValue

#### 功能描述

向蓝牙低功耗设备特征值中写入二进制数据。注意：必须设备的特征支持 write 才可以成功调用。

**注意**

- 并行调用多次会存在写失败的可能性。

- 小程序不会对写入数据包大小做限制，但系统与蓝牙设备会限制蓝牙 4.0 单次传输的数据大小，超过最大字节数后会发生写入错误，建议每次写入不超过 20 字节。

- 若单次写入数据过长，iOS 上存在系统不会有任何回调的情况（包括错误回调）。

- 安卓平台上，在调用 notifyBLECharacteristicValueChange 成功后立即调用本接口，在部分机型上会发生 10008 系统错误

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | WriteBLECharacteristicValueOption | 详见 WriteBLECharacteristicValueOption 定义 |


### M233.StartGameLive

#### 功能描述

小游戏内主动发起直播，开发者可在游戏内设置一键开播入口

startGameLive 接口需要用户产生点击行为后才能调用,要在M233.OnTouchEnd事件中调用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StartGameLiveOption | 详见 StartGameLiveOption 定义 |


### M233.CheckGameLiveEnabled

#### 功能描述

检查用户是否有直播权限以及用户设备是否支持直播

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CheckGameLiveEnabledOption | 详见 CheckGameLiveEnabledOption 定义 |


### M233.GetUserCurrentGameliveInfo

#### 功能描述

获取小游戏用户当前正在直播的信息（可查询当前直播的 feedId）

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetUserCurrentGameliveInfoOption | 详见 GetUserCurrentGameliveInfoOption 定义 |


### M233.GetUserRecentGameLiveInfo

#### 功能描述

获取小游戏用户最近已结束的直播的信息（可查询最近已结束的直播的 feedId）

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetUserRecentGameLiveInfoOption | 详见 GetUserRecentGameLiveInfoOption 定义 |


### M233.GetUserGameLiveDetails

#### 功能描述

获取小游戏用户的已结束的直播数据

错误码：-10000400：参数无效；-10115001：存在未结束的直播

encryptedData 解密后得到的数据结构：

```
{
watermark: {
    timestamp,
    appid
},

liveInfoList: [{
    feedId,                    // 直播id
    description,               // 直播主题
    startTime,                 // 开播时间戳
    endTime,                   // 关播时间戳
    totalCheerCount,           // 主播收到的喝彩总数
    totalAudienceCount,        // 直播间总观众人数
    liveDurationInSeconds      // 直播总时长
}]
}
```

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetUserGameLiveDetailsOption | 详见 GetUserGameLiveDetailsOption 定义 |


### M233.OpenChannelsLiveCollection

#### 功能描述

支持打开当前游戏的直播专区

接口需要用户产生点击行为后才能调用,要在M233.OnTouchEnd事件中调用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenChannelsLiveCollectionOption | 详见 OpenChannelsLiveCollectionOption 定义 |


### M233.OpenPage

#### 功能描述

打开游戏内容页面，从 2.25.1 基础库开始支持

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenPageOption | 详见 OpenPageOption 定义 |


### M233.RequestMidasPaymentGameItem

#### 功能描述

~~发起米大师支付~~ 

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequestMidasPaymentGameItemOption | 详见 RequestMidasPaymentGameItemOption 定义 |


### M233.RequestSubscribeLiveActivity

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RequestSubscribeLiveActivityOption | 详见 RequestSubscribeLiveActivityOption 定义 |


### M233.OpenBusinessView

#### 功能描述

打开业务页面

从基础库 v3.1.0 开始支持

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenBusinessViewOption | 详见 OpenBusinessViewOption 定义 |


### M233.ExitPointerLock

#### 功能描述

解除锁定鼠标指针。此接口仅在 Windows、Mac 端支持。

### M233.OperateGameRecorderVideo

#### 功能描述

~~分享游戏对局回放。安卓小游戏宿主8.0.28开始支持，iOS小游戏宿主8.0.30开始支持。~~

mock，无法使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OperateGameRecorderVideoOption | 详见 OperateGameRecorderVideoOption 定义 |


### M233.RemoveStorageSync

#### 功能描述

removeStorage 的同步版本

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  |

### M233.ReportEvent\<T\>

#### 功能描述

事件上报

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| eventId | string |  |
| data | T |  |

### M233.ReportMonitor

#### 功能描述

自定义业务数据监控上报接口。

**使用说明**

使用前，需要在「小程序管理后台-运维中心-性能监控-业务数据监控」中新建监控事件，配置监控描述与告警类型。每一个监控事件对应唯一的监控ID，开发者最多可以创建128个监控事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| name | string |  |
| value | double |  |


### M233.ReportPerformance

#### 功能描述

小程序测速上报。使用前，需要在小程序管理后台配置。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| id | double |  |
| value | double |  |
| dimensions | string |  |


### M233.ReportUserBehaviorBranchAnalytics

#### 功能描述

用于分支相关的UI组件（一般是按钮）相关事件的上报，事件目前有曝光、点击两种

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReportUserBehaviorBranchAnalyticsOption | 详见 ReportUserBehaviorBranchAnalyticsOption 定义 |


### M233.RequestPointerLock

#### 功能描述

锁定鼠标指针。锁定指针后，鼠标会被隐藏，可以通过 touchMove(#) 事件获取鼠标偏移量。 **此接口仅在 Windows、Mac 端支持，且必须在用户进行操作后才可调用。**

### M233.ReserveChannelsLive

#### 功能描述

预约视频号直播

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReserveChannelsLiveOption | 详见 ReserveChannelsLiveOption 定义 |


### M233.RevokeBufferURL

#### 功能描述

根据 URL 销毁存在内存中的数据

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| url | string |  |


### M233.SetPreferredFramesPerSecond

#### 功能描述

可以修改渲染帧率。默认渲染帧率为 60 帧每秒。修改后，requestAnimationFrame 的回调频率会发生改变。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fps | double |  |

### M233.SetStorageSync\<T\>

#### 功能描述

将数据存储在本地缓存中指定的 key 中。会覆盖掉原来该 key 对应的内容。除非用户主动删除或因存储空间原因被系统清理，否则数据都一直可用。单个 key 允许存储的最大数据长度为 1MB，所有数据存储上限为 10MB。

**注意**

storage 应只用来进行数据的持久化存储，不应用于运行时的数据传递或全局状态管理。启动过程中过多的同步读写存储，会显著影响启动耗时。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string |  |
| data | T |  |


### M233.ShareAppMessage

#### 功能描述

主动拉起转发，进入选择通讯录界面。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ShareAppMessageOption | 详见 ShareAppMessageOption 定义 |


### M233.TriggerGC

#### 功能描述

加快触发 JavaScriptCore 垃圾回收（Garbage Collection）。GC 时机是由 JavaScriptCore 来控制的，并不能保证调用后马上触发 GC。

### M233.OnAccelerometerChange

#### 功能描述

监听加速度数据事件。频率根据 startAccelerometer() 的 interval 参数, 接口调用后会自动开始监听。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnAccelerometerChangeListenerResult\> |  |


### M233.OffAccelerometerChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnAccelerometerChangeListenerResult\> |  |


### M233.OnAudioInterruptionBegin

#### 功能描述

监听音频因为受到系统占用而被中断开始事件。以下场景会触发此事件：闹钟、电话、FaceTime 通话、小游戏宿主语音聊天、小游戏宿主视频聊天、有声广告开始播放、实名认证页面弹出等。此事件触发后，小程序内所有音频会暂停。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OffAudioInterruptionBegin

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OnAudioInterruptionEnd

#### 功能描述

监听音频中断结束事件。在收到 onAudioInterruptionBegin 事件之后，小程序内所有音频会暂停，收到此事件之后才可再次播放成功

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OffAudioInterruptionEnd

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OnBLEConnectionStateChange

#### 功能描述

监听蓝牙低功耗连接状态改变事件。包括开发者主动连接或断开连接，设备丢失，连接异常断开等等

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLEConnectionStateChangeListenerResult\> |  |


### M233.OffBLEConnectionStateChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLEConnectionStateChangeListenerResult\> |  |


### M233.OnBLEMTUChange

#### 功能描述

监听蓝牙低功耗的最大传输单元变化事件（仅安卓触发）。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLEMTUChangeListenerResult\> |  |


### M233.OffBLEMTUChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLEMTUChangeListenerResult\> |  |


### M233.OnBLEPeripheralConnectionStateChanged

#### 功能描述

监听当前外围设备被连接或断开连接事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLEPeripheralConnectionStateChangedListenerResult\> |  |


### M233.OffBLEPeripheralConnectionStateChanged

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBLEPeripheralConnectionStateChangedListenerResult\> |  |


### M233.OnBackgroundFetchData

#### 功能描述

监听收到 backgroundFetch 数据事件。如果监听时请求已经完成，则事件不会触发。建议和 getBackgroundFetchData 配合使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBackgroundFetchDataListenerResult\> |  |


### M233.OnBeaconServiceChange

#### 功能描述

监听 Beacon 服务状态变化事件，仅能注册一个监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBeaconServiceChangeListenerResult\> |  |


### M233.OffBeaconServiceChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBeaconServiceChangeListenerResult\> |  |


### M233.OnBeaconUpdate

#### 功能描述

监听 Beacon 设备更新事件，仅能注册一个监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBeaconUpdateListenerResult\> |  |


### M233.OffBeaconUpdate

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBeaconUpdateListenerResult\> |  |


### M233.OnBluetoothAdapterStateChange

#### 功能描述

监听蓝牙适配器状态变化事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBluetoothAdapterStateChangeListenerResult\> |  |


### M233.OffBluetoothAdapterStateChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBluetoothAdapterStateChangeListenerResult\> |  |


### M233.OnBluetoothDeviceFound

#### 功能描述

监听搜索到新设备的事件

**注意**

- 若在 onBluetoothDeviceFound 接口获取到的数组中。

**注意**

- 蓝牙设备在被搜索到时，系统返回的 `name` 字段一般为广播包中的 `LocalName` 字段中的设备名称，而如果与蓝牙设备建立连接，系统返回的 `name` 字段会改为从蓝牙设备上获取到的 `GattName`。若需要动态改变设备名称并展示，建议使用 `localName` 字段。

- 安卓下部分机型需要有位置权限才能搜索到设备，需留意是否开启了位置权限

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBluetoothDeviceFoundListenerResult\> |  |


### M233.OffBluetoothDeviceFound

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnBluetoothDeviceFoundListenerResult\> |  |


### M233.OnCompassChange

#### 功能描述

监听罗盘数据变化事件。频率：5 次/秒，接口调用后会自动开始监听，可使用 stopCompass 停止监听。

**accuracy 在 iOS/Android 的差异**

由于平台差异，accuracy 在 iOS/Android 的值不同。

- iOS：accuracy 是一个 number 类型的值，表示相对于磁北极的偏差。0 表示设备指向磁北，90 表示指向东，180 表示指向南，依此类推。

- Android：accuracy 是一个 string 类型的枚举值。

| 值              | 说明                                                                                   |
| --------------- | -------------------------------------------------------------------------------------- |
| high            | 高精度                                                                                 |
| medium          | 中等精度                                                                               |
| low             | 低精度                                                                                 |
| no-contact      | 不可信，传感器失去连接                                                                 |
| unreliable      | 不可信，原因未知                                                                       |
| unknow ${value} | 未知的精度枚举值，即该 Android 系统此时返回的表示精度的 value 不是一个标准的精度枚举值 |
#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnCompassChangeListenerResult\> |  |


### M233.OffCompassChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnCompassChangeListenerResult\> |  |


### M233.OnDeviceMotionChange

#### 功能描述

监听设备方向变化事件。频率根据 startDeviceMotionListening() 停止监听。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnDeviceMotionChangeListenerResult\> |  |


### M233.OffDeviceMotionChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnDeviceMotionChangeListenerResult\> |  |


### M233.OnDeviceOrientationChange

#### 功能描述

监听屏幕转向切换事件

**注意事项**

- 在基础库 v2.26.0 之前，onDeviceOrientationChange 只监听左横屏和右横屏之间切换的事件，且仅在 game.json 中配置 deviceOrientation 的值为 landscape 时生效。

- 从基础库 v2.26.0 开始，onDeviceOrientationChange 会同时监听通过 setDeviceOrientation 接口切换横竖屏的事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnDeviceOrientationChangeListenerResult\> |  |


### M233.OffDeviceOrientationChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnDeviceOrientationChangeListenerResult\> |  |


### M233.OnError

#### 功能描述

监听全局错误事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| error | Action\<Error\> |  |


### M233.OffError

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| error | Action\<Error\> |  |


### M233.OnHide

#### 功能描述

监听小游戏隐藏到后台事件。锁屏、按 HOME 键退到桌面、显示在聊天顶部等操作会触发此事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OffHide

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OnInteractiveStorageModified

#### 功能描述

监听成功修改好友的互动型托管数据事件，该接口在游戏主域使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<string\> |  |


### M233.OffInteractiveStorageModified

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<string\> |  |


### M233.OnKeyDown

#### 功能描述

监听键盘按键按下事件，仅适用于 PC 平台

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyDownListenerResult\> |  |


### M233.OffKeyDown

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyDownListenerResult\> |  |


### M233.OnKeyUp

#### 功能描述

监听键盘按键弹起事件，仅适用于 PC 平台

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyDownListenerResult\> |  |


### M233.OffKeyUp

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyDownListenerResult\> |  |


### M233.OnKeyboardComplete

#### 功能描述

监听监听键盘收起的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardInputListenerResult\> |  |


### M233.OffKeyboardComplete

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardInputListenerResult\> |  |


### M233.OnKeyboardConfirm

#### 功能描述

监听用户点击键盘 Confirm 按钮时的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardInputListenerResult\> |  |


### M233.OffKeyboardConfirm

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardInputListenerResult\> |  |


### M233.OnKeyboardHeightChange

#### 功能描述

监听键盘高度变化事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardHeightChangeListenerResult\> |  |


### M233.OffKeyboardHeightChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardHeightChangeListenerResult\> |  |


### M233.OnKeyboardInput

#### 功能描述

监听键盘输入事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardInputListenerResult\> |  |


### M233.OffKeyboardInput

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnKeyboardInputListenerResult\> |  |


### M233.OnMemoryWarning

#### 功能描述

监听内存不足告警事件。

当 iOS/Android 向小程序进程发出内存警告时，触发该事件。触发该事件不意味小程序被杀，大部分情况下仅仅是告警，开发者可在收到通知后回收一些不必要资源避免进一步加剧内存紧张。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMemoryWarningListenerResult\> |  |


### M233.OffMemoryWarning

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMemoryWarningListenerResult\> |  |


### M233.OnMessage

#### 功能描述

监听主域发送的消息

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<string\> |  |


### M233.OnMouseDown

#### 功能描述

监听鼠标按键按下事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMouseDownListenerResult\> |  |


### M233.OffMouseDown

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMouseDownListenerResult\> |  |


### M233.OnMouseMove

#### 功能描述

监听鼠标移动事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMouseMoveListenerResult\> |  |


### M233.OffMouseMove

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMouseMoveListenerResult\> |  |


### M233.OnMouseUp

#### 功能描述

监听鼠标按键弹起事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMouseDownListenerResult\> |  |


### M233.OffMouseUp

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnMouseDownListenerResult\> |  |


### M233.OnNetworkStatusChange

#### 功能描述

监听网络状态变化事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnNetworkStatusChangeListenerResult\> |  |


### M233.OffNetworkStatusChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnNetworkStatusChangeListenerResult\> |  |


### M233.OnNetworkWeakChange

#### 功能描述

监听弱网状态变化事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnNetworkWeakChangeListenerResult\> |  |


### M233.OffNetworkWeakChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnNetworkWeakChangeListenerResult\> |  |


### M233.OnScreenRecordingStateChanged

#### 功能描述

监听用户录屏事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnScreenRecordingStateChangedListenerResult\> |  |


### M233.OffScreenRecordingStateChanged

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnScreenRecordingStateChangedListenerResult\> |  |


### M233.OnShareMessageToFriend

#### 功能描述

监听主域接收`shareMessageToFriend`接口的成功失败通知事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnShareMessageToFriendListenerResult\> |  |


### M233.OnShow

#### 功能描述

监听小游戏回到前台的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnShowListenerResult\> |  |


### M233.OffShow

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnShowListenerResult\> |  |


### M233.OnUnhandledRejection

#### 功能描述

监听未处理的 Promise 拒绝事件

**注意**

安卓平台暂时不会派发该事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnUnhandledRejectionListenerResult\> |  |


### M233.OffUnhandledRejection

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnUnhandledRejectionListenerResult\> |  |


### M233.OnUserCaptureScreen

#### 功能描述

监听用户主动截屏事件。用户使用系统截屏按键截屏时触发，只能注册一个监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OffUserCaptureScreen

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | Action\<GeneralCallbackResult\> |  |


### M233.OnVoIPChatInterrupted

#### 功能描述

监听被动断开实时语音通话事件。包括小游戏切入后端时断开

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatInterruptedListenerResult\> |  |


### M233.OffVoIPChatInterrupted

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatInterruptedListenerResult\> |  |


### M233.OnVoIPChatMembersChanged

#### 功能描述

监听实时语音通话成员在线状态变化事件。有成员加入/退出通话时触发回调

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatMembersChangedListenerResult\> |  |


### M233.OffVoIPChatMembersChanged

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatMembersChangedListenerResult\> |  |


### M233.OnVoIPChatSpeakersChanged

#### 功能描述

监听实时语音通话成员通话状态变化事件。有成员开始/停止说话时触发回调

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatSpeakersChangedListenerResult\> |  |


### M233.OffVoIPChatSpeakersChanged

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatSpeakersChangedListenerResult\> |  |


### M233.OnVoIPChatStateChanged

#### 功能描述

监听房间状态变化事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatStateChangedListenerResult\> |  |


### M233.OffVoIPChatStateChanged

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnVoIPChatStateChangedListenerResult\> |  |


### M233.OnWheel

#### 功能描述

监听鼠标滚轮事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnWheelListenerResult\> |  |


### M233.OffWheel

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnWheelListenerResult\> |  |


### M233.OnWindowResize

#### 功能描述

监听窗口尺寸变化事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnWindowResizeListenerResult\> |  |


### M233.OffWindowResize

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | Action\<OnWindowResizeListenerResult\> |  |


### M233.OnAddToFavorites

#### 功能描述

监听用户点击菜单「收藏」按钮时触发的事件（安卓7.0.15起支持，iOS 暂不支持）

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnAddToFavoritesListenerResult\>\> |  |


### M233.OffAddToFavorites

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnAddToFavoritesListenerResult\>\> |  |


### M233.OnCopyUrl

#### 功能描述

监听用户点击右上角菜单的「复制链接」按钮时触发的事件。本接口为 Beta 版本，暂只在 Android 平台支持。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnCopyUrlListenerResult\>\> |  |


### M233.OffCopyUrl

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnCopyUrlListenerResult\>\> |  |


### M233.OnHandoff

#### 功能描述

监听用户点击菜单「在电脑上打开」按钮时触发的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnHandoffListenerResult\>\> |  |


### M233.OffHandoff

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnHandoffListenerResult\>\> |  |


### M233.OnShareTimeline

#### 功能描述

监听用户点击右上角菜单的「分享到朋友圈」按钮时触发的事件。本接口为 Beta 版本，暂只在 Android 平台支持。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnShareTimelineListenerResult\>\> |  |


### M233.OffShareTimeline

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<Action\<OnShareTimelineListenerResult\>\> |  |


### M233.OnGameLiveStateChange

#### 功能描述

监听小游戏直播状态变化事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
|  | Action\<OnGameLiveStateChangeCallbackResult |  |
| callback | Action\<OnGameLiveStateChangeCallbackResponse\>\> |  |


### M233.OffGameLiveStateChange

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
|  | Action\<OnGameLiveStateChangeCallbackResult |  |
| callback | Action\<OnGameLiveStateChangeCallbackResponse\>\> |  |


### M233.SetHandoffQuery

#### 功能描述

设置接力参数，该接口需要在游戏域调用

#### 返回值

 bool

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | string |  |


### M233.GetAccountInfoSync

#### 功能描述

获取当前账号信息。线上小程序版本号仅支持在正式版小程序中获取，开发版和体验版中无法获取。

#### 返回值

 AccountInfo

### M233.GetAppAuthorizeSetting

#### 功能描述

获取小游戏宿主APP授权设置

**返回值说明**

`'authorized'` 表示已经获得授权，无需再次请求授权；

`'denied'` 表示请求授权被拒绝，无法再次请求授权；（此情况需要引导用户打开系统设置，在设置页中打开权限）

`'non determined'` 表示尚未请求授权，会在小游戏宿主下一次调用系统相应权限时请求；（仅 iOS 会出现。此种情况下引导用户打开系统设置，不展示开关）

#### 返回值

 AppAuthorizeSetting

### M233.GetAppBaseInfo

#### 功能描述

获取小游戏宿主APP基础信息

#### 返回值

 AppBaseInfo

### M233.GetBatteryInfoSync

#### 功能描述

getBatteryInfo 的同步版本

#### 返回值

 GetBatteryInfoSyncResult

### M233.GetDeviceInfo

#### 功能描述

获取设备基础信息

#### 返回值

 DeviceInfo

### M233.GetEnterOptionsSync

#### 功能描述

获取小游戏打开的参数（包括冷启动和热启动）

**返回有效 referrerInfo 的场景**

| 场景值 | 场景                            | appId含义  |
| ------ | ------------------------------- | ---------- |
| 1020   | 公众号 profile 页相关小程序列表 | 来源公众号 |
| 1035   | 公众号自定义菜单                | 来源公众号 |
| 1036   | App 分享消息卡片                | 来源App    |
| 1037   | 小程序打开小程序                | 来源小程序 |
| 1038   | 从另一个小程序返回              | 来源小程序 |
| 1043   | 公众号模板消息                  | 来源公众号 |
**不同 apiCategory 场景下的 API 限制**

`X` 表示 API 被限制无法使用；不在表格中的 API 不限制。

|                                       | default | nativeFunctionalized | browseOnly | embedded |
|-|-|-|-|-|
|navigateToMiniProgram                  |         | `X`                  | `X`        |          |
|openSetting                            |         |                      | `X`        |          |
|&lt;button open-type="share"&gt;       |         | `X`                  | `X`        | `X`      |
|&lt;button open-type="feedback"&gt;    |         |                      | `X`        |          |
|&lt;button open-type="open-setting"&gt;|         |                      | `X`        |          |
|openEmbeddedMiniProgram                |         | `X`                  | `X`        | `X`      |
**注意**

部分版本在无`referrerInfo`的时候会返回 `undefined`，建议使用 `options.referrerInfo && options.referrerInfo.appId` 进行判断。

#### 返回值

 EnterOptionsGame


### M233.GetExptInfoSync\<T\>

#### 功能描述


给定实验参数数组，获取对应的实验参数值

**提示**

假设实验参数有 `color`, `size`

调用 getExptInfoSync() 会返回 `{color:'#fff',size:20}` 类似的结果

而 getExptInfoSync(['color']) 则只会返回 `{color:'#fff'}`

#### 返回值

T


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| keys | string[] |  |

### M233.GetExtConfigSync\<T\>

#### 功能描述


~~getExtConfig 的同步版本。~~

mock, 无法使用


#### 返回值

T

### M233.GetLaunchOptionsSync

#### 功能描述

获取小游戏冷启动时的参数。热启动参数通过 onShow 接口获取。

**返回有效 referrerInfo 的场景**

| 场景值 | 场景                            | appId含义  |
| ------ | ------------------------------- | ---------- |
| 1020   | 公众号 profile 页相关小程序列表 | 来源公众号 |
| 1035   | 公众号自定义菜单                | 来源公众号 |
| 1036   | App 分享消息卡片                | 来源App    |
| 1037   | 小程序打开小程序                | 来源小程序 |
| 1038   | 从另一个小程序返回              | 来源小程序 |
| 1043   | 公众号模板消息                  | 来源公众号 |
**注意**

部分版本在无`referrerInfo`的时候会返回 `undefined`，

建议使用 `options.referrerInfo && options.referrerInfo.appId` 进行判断。

#### 返回值

 LaunchOptionsGame

### M233.GetMenuButtonBoundingClientRect

#### 功能描述

获取菜单按钮（右上角胶囊按钮）的布局位置信息。坐标信息以屏幕左上角为原点。

#### 返回值

 ClientRect

### M233.GetStorageInfoSync

#### 功能描述

getStorageInfo 的同步版本

#### 返回值

 GetStorageInfoSyncOption

### M233.GetSystemInfoSync

#### 功能描述

getSystemInfo 的同步版本

#### 返回值

 SystemInfo

### M233.GetSystemSetting

#### 功能描述

获取设备设置

#### 返回值

 SystemSetting

### M233.GetWindowInfo

#### 功能描述

获取窗口信息

#### 返回值

 WindowInfo

### M233.CreateImageData

#### 功能描述

创建一个 ImageData 图片数据对象

#### 返回值

 ImageData

### M233.CreatePath2D

#### 功能描述

创建一个 Path2D 路径对象

#### 返回值

 Path2D

### M233.IsPointerLocked

#### 功能描述

检查鼠标指针是否被锁定。此接口仅在 Windows、Mac 端支持。

#### 返回值

 bool

### M233.IsVKSupport

#### 功能描述

~~判断支持版本~~

mock，无法使用

#### 返回值

 bool

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| version | string |  |


### M233.SetCursor

#### 功能描述

加载自定义光标，仅支持 PC 平台

**注意**

- 传入图片太大可能会导致设置无效，推荐图标大小 32x32

- 基础库 v2.16.0 后，支持更多图片格式以及关键字种类（参考 CSS 标准）

#### 返回值

 bool

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |
| x | double |  |
| y | double |  |


### M233.SetMessageToFriendQuery

#### 功能描述

设置 shareMessageToFriend 接口 query 字段的值

#### 返回值

 bool

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SetMessageToFriendQueryOption | 详见 SetMessageToFriendQueryOption 定义 |


### M233.GetTextLineHeight

#### 功能描述

获取一行文本的行高

#### 返回值

 double

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetTextLineHeightOption | 详见 GetTextLineHeightOption 定义 |


### M233.LoadFont

#### 功能描述

加载自定义字体文件

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |


### M233.GetGameLiveState

#### 功能描述

查询当前直播状态

#### 返回值

 GameLiveState

### M233.DownloadFile

#### 功能描述

下载文件资源到本地。客户端直接发起一个 HTTPS GET 请求，返回文件的本地临时路径 (本地路径)，单次下载允许的最大文件为 200MB。

注意：请在服务端响应的 header 中指定合理的 `Content-Type` 字段，以保证客户端正确处理文件类型。

#### 返回值

 M233DownloadTask

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | DownloadFileOption | 详见 DownloadFileOption 定义 |


### M233.CreateFeedbackButton

#### 功能描述

创建打开意见反馈页面的按钮

#### 返回值

 M233FeedbackButton

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CreateOpenSettingButtonOption | 详见 CreateOpenSettingButtonOption 定义 |


### M233.GetLogManager

#### 功能描述

获取日志管理器对象。

#### 返回值

 M233LogManager

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetLogManagerOption | 详见 GetLogManagerOption 定义 |


### M233.GetRealtimeLogManager

#### 功能描述

获取实时日志管理器对象。

#### 返回值

 M233RealtimeLogManager

### M233.GetUpdateManager

#### 功能描述

获取**全局唯一**的版本更新管理器，用于管理小程序更新。关于小程序的更新机制。

#### 返回值

 M233UpdateManager

### M233.CreateVideoDecoder

#### 功能描述

创建视频解码器，可逐帧获取解码后的数据

#### 返回值

 M233VideoDecoder

### M233AssetBundle.LoadFromFileAsync

#### 返回值

 M233AssetBundleRequest

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |


### M233AssetBundle.LoadFromFileAsync

#### 返回值

 M233AssetBundleRequest

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |
| crc | uint |  |


### M233AssetBundle.LoadFromFileAsync

#### 返回值

 M233AssetBundleRequest

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |
| crc | uint |  |
| offset | ulong |  |


### M233AssetBundle.LoadFromFile

#### 返回值

 AssetBundle

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |


### M233AssetBundle.LoadFromFile

#### 返回值

 AssetBundle

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |
| crc | uint |  |


### M233AssetBundle.LoadFromFile

#### 返回值

 AssetBundle

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |
| crc | uint |  |
| offset | ulong |  |


### M233AssetBundle.UnloadAllAssetBundles

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| unloadAllObjects | bool |  |


### M233AssetBundle.GetAssetBundle

#### 返回值

 UnityWebRequest

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| uri | string |  |


### M233AssetBundle.GetAssetBundle

#### 返回值

 UnityWebRequest

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| uri | string |  |
| crc | uint |  |

### M233BaseAd.Show

#### 功能描述

显示广告。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| success | Action\<M233TextResponse\> | 成功回调 |
| failed | Action\<M233TextResponse\> | 失败回调 |


### M233BaseAd.Show

#### 功能描述

显示广告。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| branchId | string |  |
| branchDim | string |  |
| success | Action\<M233TextResponse\> | 成功回调 |
| failed | Action\<M233TextResponse\> | 失败回调 |


### M233BaseAd.OnError

#### 功能描述

监听广告错误事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233ADErrorResponse\> | 广告错误事件的回调函数,可详见 |


### M233BaseAd.OnLoad

#### 功能描述

监听 banner 广告加载事件。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233ADLoadResponse\> | 广告加载事件的回调函数 |


### M233BaseAd.OffError

#### 功能描述

取消监听广告错误事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233ADErrorResponse\> | 广告错误事件的回调函数 |


### M233BaseAd.OffLoad

#### 功能描述

取消监听广告加载事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233ADLoadResponse\> | 广告加载事件的回调函数 |


### M233BaseAd.Destroy

#### 功能描述

销毁广告,如果是激励视频广告且multiton参数默认设置为false,则请慎用Destroy,调用后，后续可能无法再创建激励视频广告

### M233Canvas.ToTempFilePathSync

#### 功能描述

同步的将当前 Canvas 保存为一个临时文件

华为机型分享有已知bug，推荐使用异步版本

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233ToTempFilePathSyncParam |  |


### M233Canvas.ToTempFilePath

#### 功能描述

异步的将当前 Canvas 保存为一个临时文件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | M233ToTempFilePathParam |  |

### M233FileSystemManager.WriteFileSync

#### 功能描述

同步写文件

#### 返回值

 string, 错误信息，如果成功的话返回ok

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要写入的文件路径 (本地路径) |
| data | string | 要写入的文本 |
| encoding | string | 指定写入文件的字符编码 |


### M233FileSystemManager.WriteFileSync

#### 功能描述

同步写文件

#### 返回值

 string, 错误信息，如果成功的话返回ok

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要写入的文件路径 (本地路径) |
| data | byte[] | 要写入的二进制数据 |
| encoding | string | 指定写入文件的字符编码 |


### M233FileSystemManager.WriteFile

#### 功能描述

将二进制写入文件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | WriteFileParam |  |


### M233FileSystemManager.WriteFile

#### 功能描述

将字符串写入文件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | WriteFileStringParam |  |


### M233FileSystemManager.AppendFile

#### 功能描述

在文件结尾追加二进制内容

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | WriteFileParam |  |


### M233FileSystemManager.AppendFile

#### 功能描述

在文件结尾追加文本内容

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | WriteFileStringParam |  |


### M233FileSystemManager.ReadFile

#### 功能描述

读取本地文件内容

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReadFileParam |  |


### M233FileSystemManager.ReadFileSync

#### 功能描述

同步读取本地文件

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要读取的文件的路径 (本地路径) |
| encoding | string | 指定读取文件的字符编码,不能为空 |
| position | long? |  |
| length | long? |  |


### M233FileSystemManager.AccessSync

#### 功能描述

同步判断文件/目录是否存在

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 要判断是否存在的文件/目录路径 (本地路径) |


### M233FileSystemManager.Access

#### 功能描述

判断文件/目录是否存在，成功返回 "access:ok" 其他为失败，不可访问

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | AccessParam |  |


### M233FileSystemManager.CopyFileSync

#### 功能描述

同步复制文件，成功返回 "copyFile:ok" 其他为失败

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| srcPath | string | 源文件路径，支持本地路径 |
| destPath | string | 目标文件路径，支持本地路径 |


### M233FileSystemManager.CopyFile

#### 功能描述

复制文件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | CopyFileParam |  |


### M233FileSystemManager.UnlinkSync

#### 功能描述

同步删除文件

#### 返回值

 string，成功返回 "unlink:ok" 其他为失败

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 源文件路径，支持本地路径 |


### M233FileSystemManager.Unlink

#### 功能描述

删除文件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | UnlinkParam |  |


### M233FileSystemManager.Mkdir

#### 功能描述

创建目录

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | MkdirParam |  |


### M233FileSystemManager.MkdirSync

#### 功能描述

同步创建目录

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| dirPath | string | 创建的目录路径 (本地路径) |
| recursive | bool | 是否在递归创建该目录的上级目录后再创建该目录。如果对应的上级目录已经存在，则不创建该上级目录。如 dirPath 为 a/b/c/d 且 recursive 为 true，将创建 a 目录，再在 a 目录下创建 b 目录，以此类推直至创建 a/b/c 目录下的 d 目录。 |


### M233FileSystemManager.Rmdir

#### 功能描述

删除目录

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| param | RmdirParam |  |


### M233FileSystemManager.RmdirSync

#### 功能描述

同步删除目录

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| dirPath | string | 要删除的目录路径 (本地路径) |
| recursive | bool | 是否递归删除目录。如果为 true，则删除该目录和该目录下的所有子目录以及文件 |


### M233FileSystemManager.AppendFileSync

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string |  |
| data | string |  |
| encoding | string |  |


### M233FileSystemManager.AppendFileSync

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string |  |
| data | byte[] |  |
| encoding | string |  |


### M233FileSystemManager.Close

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | FileSystemManagerCloseOption | 详见 FileSystemManagerCloseOption 定义 |


### M233FileSystemManager.Fstat

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | FstatOption | 详见 FstatOption 定义 |


### M233FileSystemManager.Ftruncate

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | FtruncateOption | 详见 FtruncateOption 定义 |


### M233FileSystemManager.GetFileInfo

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetFileInfoOption | 详见 GetFileInfoOption 定义 |


### M233FileSystemManager.GetSavedFileList

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | GetSavedFileListOption | 详见 GetSavedFileListOption 定义 |


### M233FileSystemManager.Open

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenOption | 详见 OpenOption 定义 |


### M233FileSystemManager.Read

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReadOption | 详见 ReadOption 定义 |


### M233FileSystemManager.ReadZipEntry

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReadZipEntryOption | 详见 ReadZipEntryOption 定义 |


### M233FileSystemManager.ReadZipEntry

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReadZipEntryOptionString | 详见 ReadZipEntryOptionString 定义 |


### M233FileSystemManager.Readdir

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReaddirOption | 详见 ReaddirOption 定义 |


### M233FileSystemManager.RemoveSavedFile

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RemoveSavedFileOption | 详见 RemoveSavedFileOption 定义 |


### M233FileSystemManager.Rename

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RenameOption | 详见 RenameOption 定义 |


### M233FileSystemManager.RenameSync

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| oldPath | string |  |
| newPath | string |  |


### M233FileSystemManager.SaveFile

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | SaveFileOption | 详见 SaveFileOption 定义 |


### M233FileSystemManager.Truncate

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | TruncateOption | 详见 TruncateOption 定义 |


### M233FileSystemManager.Unzip

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UnzipOption | 详见 UnzipOption 定义 |


### M233FileSystemManager.Write

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | WriteOption | 详见 WriteOption 定义 |


### M233FileSystemManager.Write

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | WriteStringOption | 详见 WriteStringOption 定义 |


### M233FileSystemManager.ReadSync

#### 返回值

 ReadResult

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | ReadSyncOption | 详见 ReadSyncOption 定义 |


### M233FileSystemManager.FstatSync

#### 返回值

 Stats

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | FstatSyncOption | 详见 FstatSyncOption 定义 |


### M233FileSystemManager.WriteSync

#### 返回值

 WriteResult

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | WriteSyncOption | 详见 WriteSyncOption 定义 |


### M233FileSystemManager.WriteSync

#### 返回值

 WriteResult

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | WriteSyncStringOption | 详见 WriteSyncStringOption 定义 |


### M233FileSystemManager.OpenSync

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | OpenSyncOption | 详见 OpenSyncOption 定义 |


### M233FileSystemManager.SaveFileSync

#### 返回值

 string

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFilePath | string |  |
| filePath | string |  |


### M233FileSystemManager.CloseSync

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | CloseSyncOption | 详见 CloseSyncOption 定义 |


### M233FileSystemManager.FtruncateSync

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | FtruncateSyncOption | 详见 FtruncateSyncOption 定义 |


### M233FileSystemManager.TruncateSync

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | TruncateSyncOption | 详见 TruncateSyncOption 定义 |


### M233InnerAudioContext.Play

#### 功能描述

播放

### M233InnerAudioContext.Pause

#### 功能描述

暂停。暂停后的音频再播放会从暂停处开始播放

### M233InnerAudioContext.Stop

#### 功能描述

停止。停止后的音频再播放会从头开始播放。

### M233InnerAudioContext.Seek

#### 功能描述

跳转到指定位置

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| position | float |  |


### M233InnerAudioContext.Destroy

#### 功能描述

销毁当前实例

### M233InnerAudioContext.OnCanplay

#### 功能描述

监听音频进入可以播放状态的事件。但不保证后面可以流畅播放

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffCanplay

#### 功能描述

监听音频进入可以播放状态的事件。但不保证后面可以流畅播放,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnPlay

#### 功能描述

监听音频播放事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffPlay

#### 功能描述

取消监听音频播放事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnPause

#### 功能描述

监听音频暂停事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffPause

#### 功能描述

取消监听音频暂停事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnStop

#### 功能描述

监听音频暂停事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffStop

#### 功能描述

取消监听音频暂停事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnEnded

#### 功能描述

监听音频自然播放至结束的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffEnded

#### 功能描述

取消监听音频自然播放至结束的事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnTimeUpdate

#### 功能描述

监听音频播放进度更新事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffTimeUpdate

#### 功能描述

取消监听音频播放进度更新事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnError

#### 功能描述

监听音频播放错误事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<InnerAudioContextOnErrorListenerResult\> |  |


### M233InnerAudioContext.OffError

#### 功能描述

取消监听音频播放错误事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<InnerAudioContextOnErrorListenerResult\> |  |


### M233InnerAudioContext.OnWaiting

#### 功能描述

监听音频加载中事件。当音频因为数据不足，需要停下来加载时会触发

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffWaiting

#### 功能描述

取消监听音频加载中事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnSeeking

#### 功能描述

监听音频进行跳转操作的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffSeeking

#### 功能描述

取消监听音频进行跳转操作的事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OnSeeked

#### 功能描述

监听音频完成跳转操作的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233InnerAudioContext.OffSeeked

#### 功能描述

取消监听音频完成跳转操作的事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |

### M233LaunchOpera.SetPercentage

#### 功能描述

设置游戏剩余 30% 外显进度情况

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | double | 取值 0.0 ～ 1.0 对应完整进度条的 70%～100% |


### M233LaunchOpera.GetRunning

#### 功能描述

获取当前剧情组件的运行状态

#### 返回值

 bool，True 为正在运行；False 为未运行或已结束

### M233LaunchOpera.End

#### 功能描述

提前结束正在运行的游戏

### M233LaunchOpera.onEnd

#### 功能描述

注册当剧情结束时的回调函数

由于 C# 代码启动较晚，如果在开发者注册时剧情已经结束，则在注册该方法时会立即产生回调，注册的回调只会产生1次

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<bool\> | 回调函数 |


### M233LaunchOpera.offEnd

#### 功能描述

卸载当剧情结束时的回调函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callback | Action\<bool\> | 回调函数句柄 |


### M233LaunchOpera.SetGlobalVar

#### 功能描述

设置剧情全局变量

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 被设置的变量Key |
| value | string | 被设置的变量Value |


### M233LaunchOpera.GetGlobalVar

#### 功能描述

读取剧情全局变量

#### 返回值

 string，返回剧情全局变量值，若返回 null 代表全局变量不存在。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 被读取的变量Key |


### M233LaunchOpera.IsPlayStoryLine

#### 功能描述

判断是否播放了某条故事线

#### 返回值

 bool，True 播放；False 未播放

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| uid | string | 故事线uid |

### M233OpenDataContext.PostMessage

#### 功能描述

向开放数据域发送消息

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| msg | string | 要发送的消息 |

### M233TCPSocket.BindWifi

#### 功能描述

TCPSocket.bindWifi(Object options)

需要基础库： `3.1.1`

将 TCP Socket 绑定到当前 wifi 网络，成功后会触发 onBindWifi 事件（仅安卓支持）

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | TCPSocketBindWifiOption | 详见 TCPSocketBindWifiOption 定义 |


### M233TCPSocket.Close

#### 功能描述

关闭连接

### M233TCPSocket.Connect

#### 功能描述

在给定的套接字上启动连接

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | TCPSocketConnectOption | 详见 TCPSocketConnectOption 定义 |


### M233TCPSocket.OffBindWifi

#### 功能描述

需要基础库： `3.1.1`

移除当一个 socket 绑定当前 wifi 网络成功时触发该事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OffClose

#### 功能描述

移除一旦 socket 完全关闭就发出该事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OffConnect

#### 功能描述

移除当一个 socket 连接成功建立的时候触发该事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OffError

#### 功能描述

移除当错误发生时触发的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OffMessage

#### 功能描述

移除当接收到数据的时触发该事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<TCPSocketOnMessageListenerResult\> |  |


### M233TCPSocket.OnBindWifi

#### 功能描述

需要基础库： `3.1.1`

监听当一个 socket 绑定当前 wifi 网络成功时触发该事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OnClose

#### 功能描述

监听一旦 socket 完全关闭就发出该事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OnConnect

#### 功能描述

监听当一个 socket 连接成功建立的时候触发该事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OnError

#### 功能描述

监听当错误发生时触发

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233TCPSocket.OnMessage

#### 功能描述

监听当接收到数据的时触发该事件

needInfo: 是否需要返回localInfo和remoteInfo，设置为 false 时这两个字段会返回null，设置为 true 会降低性能，请按需使用

多次使用OnMessage时needInfo以第一个OnMessage为准，OffMessage()移除所有回调后再次OnMessage可重新设置needInfo

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<TCPSocketOnMessageListenerResult\> |  |
| needInfo | bool |  |


### M233TCPSocket.Write

#### 功能描述

在 socket 上发送数据

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | object |  |


### M233UDPSocket.Close

#### 功能描述

关闭 UDP Socket 实例，相当于销毁。 在关闭之后，UDP Socket 实例不能再发送消息，每次调用 `UDPSocket.send` 将会触发错误事件，并且 message 事件回调函数也不会再也执行。在 `UDPSocket` 实例被创建后将被 Native 强引用，保证其不被 GC。在 `UDPSocket.close` 后将解除对其的强引用，让 UDPSocket 实例遵从 GC。

### M233UDPSocket.Connect

#### 功能描述

需要基础库： `2.15.0`

预先连接到指定的 IP 和 port，需要配合 write 方法一起使用

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UDPSocketConnectOption | 详见 UDPSocketConnectOption 定义 |


### M233UDPSocket.OffClose

#### 功能描述

移除关闭事件的监听函数


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233UDPSocket.OffError

#### 功能描述


移除错误事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233UDPSocket.OffListening

#### 功能描述

移除开始监听数据包消息的事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233UDPSocket.OffMessage

#### 功能描述

移除收到消息的事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<UDPSocketOnMessageListenerResult\> |  |


### M233UDPSocket.OnClose

#### 功能描述

UDPSocket.onClose(function listener)

监听关闭事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233UDPSocket.OnError

#### 功能描述

监听错误事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233UDPSocket.OnListening

#### 功能描述

监听开始监听数据包消息的事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<GeneralCallbackResult\> |  |


### M233UDPSocket.OnMessage

#### 功能描述

监听收到消息的事件

needInfo: 是否需要返回localInfo和remoteInfo，设置为 false 时这两个字段会返回null，设置为 true 会降低性能，请按需使用

多次使用OnMessage时needInfo以第一个OnMessage为准，OffMessage()移除所有回调后再次OnMessage可重新设置needInfo

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<UDPSocketOnMessageListenerResult\> |  |
| needInfo | bool |  |


### M233UDPSocket.Send

#### 功能描述

向指定的 IP 和 port 发送消息。基础库 2.9.0 起支持广播 (指定地址为 255.255.255.255)。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | UDPSocketSendOption | 详见 UDPSocketSendOption 定义 |


### M233UDPSocket.SetTTL

#### 功能描述

需要基础库： `2.18.0`

设置 IP_TTL 套接字选项，用于设置一个 IP 数据包传输时允许的最大跳步数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| ttl | double |  |


### M233UDPSocket.Write

#### 功能描述

需要基础库： `2.15.0`

用法与 send 方法相同，如果没有预先调用 connect 则与 send 无差异（注意即使调用了 connect 也需要在本接口填入地址和端口参数）

### M233UDPSocket.Bind

#### 功能描述

绑定一个系统随机分配的可用端口，或绑定一个指定的端口号

#### 返回值

 int

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| port | int? |  |


### M233UserInfoButton.InvokeCallback

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| res | M233UserInfoResponse |  |


### M233UserInfoButton.Destroy

#### 功能描述

销毁用户信息按钮

### M233UserInfoButton.Hide

#### 功能描述

隐藏用户信息按钮。

### M233UserInfoButton.OffTap

#### 功能描述

取消监听用户信息按钮的点击事件

### M233UserInfoButton.OnTap

#### 功能描述

监听用户信息按钮的点击事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233UserInfoResponse\> |  |


### M233UserInfoButton.Show

#### 功能描述

显示用户信息按钮

### M233Video.Play

#### 功能描述

播放视频

### M233Video.OnPlay

#### 功能描述

监听视频播放事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OffPlay

#### 功能描述

取消监听视频播放事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OnEnded

#### 功能描述

监听视频播放到末尾事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OffEnded

#### 功能描述

取消监听视频播放到末尾事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OnError

#### 功能描述

监听视频错误事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OffError

#### 功能描述

取消监听视频错误事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OnPause

#### 功能描述

监听视频暂停事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OffPause

#### 功能描述

取消监听视频暂停事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OnWaiting

#### 功能描述

监听视频由于需要缓冲下一帧而停止时触发

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.OffWaiting

#### 功能描述

取消监听视频由于需要缓冲下一帧而停止时触发,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action |  |


### M233Video.Destroy

#### 功能描述

销毁当前实例

### M233Video.ExitFullScreen

#### 功能描述

视频退出全屏

### M233Video.Pause

#### 功能描述

暂停

### M233Video.RequestFullScreen

#### 功能描述

视频全屏

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| direction | int | 设置全屏时视频的方向 0: 正常竖向, 90: 屏幕逆时针90度 . -90: 屏幕顺时针90度 |


### M233Video.Seek

#### 功能描述

视频跳转

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| time | int | 视频跳转到指定位置，单位为 s 秒 |


### M233Video.Stop

#### 功能描述

停止视频

### M233Video.OnTimeUpdate

#### 功能描述

监听视频播放进度更新事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233VideoTimeUpdate\> |  |


### M233Video.OffTimeUpdate

#### 功能描述

取消监听视频播放进度更新事件,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233VideoTimeUpdate\> |  |


### M233Video.OnProgress

#### 功能描述

监听视频下载（缓冲）事件

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233VideoProgress\> |  |


### M233Video.OffProgress

#### 功能描述

取消监听视频下载（缓冲）事件 ,action 为空表示移除全部事件监听

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| action | Action\<M233VideoProgress\> |  |


### AssetBundleExtensions.M233Unload


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| ab | AssetBundle |  |
| unloadAllLoadedObjects | bool |  |


### BLEPeripheralServer.addService

#### 功能描述

BLEPeripheralServer.addService(Object object)

需要基础库： `2.10.3`

添加服务。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | AddServiceOption | 详见 AddServiceOption 定义 |


### BLEPeripheralServer.offCharacteristicReadRequest

#### 功能描述

BLEPeripheralServer.offCharacteristicReadRequest(function listener)

需要基础库： `2.10.3`

移除已连接的设备请求读当前外围设备的特征值事件的监听函数


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicReadRequestListenerResult\> |  |


### BLEPeripheralServer.offCharacteristicSubscribed

#### 功能描述

BLEPeripheralServer.offCharacteristicSubscribed(function listener)

需要基础库： `2.13.0`

移除特征订阅事件的监听函数


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicSubscribedListenerResult\> |  |


### BLEPeripheralServer.offCharacteristicUnsubscribed

#### 功能描述

BLEPeripheralServer.offCharacteristicUnsubscribed(function listener)

需要基础库： `2.13.0`

移除取消特征订阅事件的监听函数

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicSubscribedListenerResult\> |  |


### BLEPeripheralServer.offCharacteristicWriteRequest

#### 功能描述

BLEPeripheralServer.offCharacteristicWriteRequest(function listener)

需要基础库： `2.10.3`

移除已连接的设备请求写当前外围设备的特征值事件的监听函数


#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicWriteRequestListenerResult\> |  |


### BLEPeripheralServer.onCharacteristicReadRequest

#### 功能描述

BLEPeripheralServer.onCharacteristicReadRequest(function listener)

需要基础库： `2.10.3`

监听已连接的设备请求读当前外围设备的特征值事件。收到该消息后需要立刻调用 writeCharacteristicValue 写回数据，否则主机不会收到响应。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicReadRequestListenerResult\> |  |


### BLEPeripheralServer.onCharacteristicSubscribed

#### 功能描述

BLEPeripheralServer.onCharacteristicSubscribed(function listener)

需要基础库： `2.13.0`

监听特征订阅事件，仅 iOS 支持。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicSubscribedListenerResult\> |  |


### BLEPeripheralServer.onCharacteristicUnsubscribed

#### 功能描述

BLEPeripheralServer.onCharacteristicUnsubscribed(function listener)

需要基础库： `2.13.0`

监听取消特征订阅事件，仅 iOS 支持。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicSubscribedListenerResult\> |  |


### BLEPeripheralServer.onCharacteristicWriteRequest

#### 功能描述

BLEPeripheralServer.onCharacteristicWriteRequest(function listener)

需要基础库： `2.10.3`

监听已连接的设备请求写当前外围设备的特征值事件。收到该消息后需要立刻调用 writeCharacteristicValue 写回数据，否则主机不会收到响应。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| listener | Action\<OnCharacteristicWriteRequestListenerResult\> |  |


### BLEPeripheralServer.removeService

#### 功能描述

BLEPeripheralServer.removeService(Object object)

需要基础库： `2.10.3`

移除服务。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | RemoveServiceOption | 详见 RemoveServiceOption 定义 |


### BLEPeripheralServer.startAdvertising

#### 功能描述

BLEPeripheralServer.startAdvertising(Object Object)

需要基础库： `2.10.3`

开始广播本地创建的外围设备。

**注意**

- Android 8.0.9 开始，支持直接使用 16/32/128 位 UUID；

- Android 8.0.9 以下版本只支持 128 位 UUID，使用 16/32 位的 UUID 时需要进行补位（系统会自动识别是否属于预分配区间），可以参考蓝牙指南；

- iOS 必须直接使用 16 位的 UUID，不能补位到 128 位，否则系统组包时仍会按照 128 位传输。iOS 暂不支持 32 位 UUID。

- iOS 同时只能发起一个广播，安卓支持同时发起多个广播。

- 传 beacon 参数时，不能同时传入 deviceName，serviceUuids，manufacturerData 参数。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| Object | StartAdvertisingObject |  |


### BLEPeripheralServer.stopAdvertising

#### 功能描述

BLEPeripheralServer.stopAdvertising(Object object)

需要基础库： `2.10.3`

停止广播。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| option | StopAdvertisingOption | 详见 StopAdvertisingOption 定义 |


### BLEPeripheralServer.writeCharacteristicValue

#### 功能描述

BLEPeripheralServer.writeCharacteristicValue(Object Object)

需要基础库： `2.10.3`

往指定特征写入二进制数据值，并通知已连接的主机，从机的特征值已发生变化，该接口会处理是走回包还是走订阅。

#### 参数

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| Object | WriteCharacteristicValueObject |  |




## 自定义参数

### AccessParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  |


### AccountInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| miniProgram | MiniProgram | 小程序账号信息 |
| plugin | Plugin | 插件账号信息（仅在插件中调用时包含这一项） |


### AddCardOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cardList | AddCardRequestInfo[] | 需要添加的卡券列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<AddCardSuccessCallbackResult\> | 接口调用成功的回调函数 |


### AddCardRequestInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cardExt | string | 卡券的扩展参数。需将 CardExt 对象 JSON 序列化为**字符串**传入 |
| cardId | string | 卡券 ID |


### AddCardResponseInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cardExt | string | 卡券的扩展参数，结构请参考下文 |
| cardId | string | 用户领取到卡券的 ID |
| code | string |  |
| isSuccess | bool | 是否成功 |


### AddCardSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cardList | AddCardResponseInfo[] | 卡券添加结果列表 |
| errMsg | string |  |


### AddServiceOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| service | BLEPeripheralService | 描述service的Object |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### AdvertiseReqObj

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| beacon | BeaconInfoObj |  |
| connectable | bool? | 当前设备是否可连接 |
| deviceName | string | 广播中 deviceName 字段，默认为空 |
| manufacturerData | ManufacturerData[] | 广播的制造商信息。仅安卓支持，iOS 因系统限制无法定制。 |
| serviceUuids | string[] | 要广播的服务 UUID 列表。使用 16/32 位 UUID 时请参考注意事项。 |


### AppAuthorizeSetting

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| albumAuthorized | string | 允许微信使用相册的开关（仅 iOS 有效） |
| bluetoothAuthorized | string | 允许微信使用蓝牙的开关（仅 iOS 有效） |
| cameraAuthorized | string | 允许微信使用摄像头的开关 |
| locationAuthorized | string | 允许微信使用定位的开关 |
| locationReducedAccuracy | bool | 定位准确度。true 表示模糊定位，false 表示精确定位（仅 iOS 有效） |
| microphoneAuthorized | string | 允许微信使用麦克风的开关 |
| notificationAlertAuthorized | string | 允许微信通知带有提醒的开关（仅 iOS 有效） |
| notificationAuthorized | string | 允许微信通知的开关 |
| notificationBadgeAuthorized | string | 允许微信通知带有标记的开关（仅 iOS 有效） |
| notificationSoundAuthorized | string | 允许微信通知带有声音的开关（仅 iOS 有效） |
| phoneCalendarAuthorized | string | 允许微信读写日历的开关 |


### AppBaseInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| SDKVersion | string | 客户端基础库版本 |
| enableDebug | bool | 是否已打开调试。可通过右上角菜单或 tj.setEnableDebug 打开调试。 |
| host | AppBaseInfoHost | 当前小程序运行的宿主环境 |
| language | string | 微信设置的语言 |
| version | string | 微信版本号 |
| theme | string |  |


### AppBaseInfoHost

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 宿主 app（第三方App） 对应的 appId （当小程序运行在第三方App环境时才返回） |


### AuthorizeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| scope | string | 需要获取权限的 scope，详见 scope 列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### AuthPrivateMessageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| shareTicket | string | shareTicket。可以从 tj.onShow 中获取。 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<AuthPrivateMessageSuccessCallbackResult\> | 接口调用成功的回调函数 |


### AuthPrivateMessageSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| encryptedData | string | 经过加密的activityId，解密后可得到原始的activityId。若解密后得到的activityId可以与开发者后台的活动id对应上则验证通过，否则表明valid字段不可靠（被篡改）  |
| errMsg | string | 错误信息 |
| iv | string | 加密算法的初始向量 |
| valid | bool | 验证是否通过 |


### BeaconError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### BeaconInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| accuracy | double | Beacon 设备的距离，单位 m。iOS 上，proximity 为 0 时，accuracy 为 -1。 |
| major | double | Beacon 设备的主 ID |
| minor | double | Beacon 设备的次 ID |
| proximity | double |  |
| rssi | double | 表示设备的信号强度，单位 dBm |
| uuid | string | Beacon 设备广播的 UUID |


### BeaconInfoObj

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| major | double | Beacon 设备的主 ID |
| minor | double | Beacon 设备的次 ID |
| uuid | string | Beacon 设备广播的 UUID |
| measuredPower | double? | 用于判断距离设备 1 米时 RSSI 大小的参考值 |


### BLECharacteristic

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| properties | BLECharacteristicProperties | 该特征支持的操作类型 |
| uuid | string | 蓝牙设备特征的 UUID |


### BLECharacteristicProperties

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| indicate | bool | 该特征是否支持 indicate 操作 |
| notify | bool | 该特征是否支持 notify 操作 |
| read | bool | 该特征是否支持 read 操作 |
| write | bool | 该特征是否支持 write 操作 |
| writeDefault | bool | 该特征是否支持有回复写操作 |
| writeNoResponse | bool | 该特征是否支持无回复写操作 |


### BLEPeripheralService

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristics | Characteristic[] | characteristics列表 |
| uuid | string | 蓝牙服务的 UUID |


### BLEService

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isPrimary | bool | 该服务是否为主服务 |
| uuid | string | 蓝牙设备服务的 UUID |


### BlueToothDevice

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| RSSI | double | 当前蓝牙设备的信号强度，单位 dBm |
| advertisData | byte[] | 当前蓝牙设备的广播数据段中的 ManufacturerData 数据段。 |
| arrayBufferLength | int? |  |
| advertisServiceUUIDs | string[] | 当前蓝牙设备的广播数据段中的 ServiceUUIDs 数据段 |
| connectable | bool | 当前蓝牙设备是否可连接（ Android 8.0 以下不支持返回该值 ） |
| deviceId | string | 蓝牙设备 id |
| localName | string | 当前蓝牙设备的广播数据段中的 LocalName 数据段 |
| name | string | 蓝牙设备名称，某些设备可能没有 |
| serviceData | Dictionary\<string, string\> | 当前蓝牙设备的广播数据段中的 ServiceData 数据段 |


### BluetoothDeviceInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 用于区分设备的 id |
| name | string | 蓝牙设备名称，某些设备可能没有 |


### BluetoothError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### CallFunctionConf

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| env | string |  |


### CallFunctionInitParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| env | string | 必填，环境ID，指定接下来调用 API 时访问哪个环境的云资源 |
| traceUser | bool | 是否在将用户访问记录到用户管理中，在控制台中可见 |


### CallFunctionParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| name | string |  |
| data | string | 这里请将数据json序列化为字符串再赋值到data |
| config | CallFunctionConf |  |


### Characteristic

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| uuid | string | characteristic 的 UUID |
| descriptors | Descriptor[] | 描述符数据 |
| permission | CharacteristicPermission | 特征权限 |
| properties | CharacteristicProperties | 特征支持的操作 |
| value | byte[] | 特征对应的二进制值 |
| arrayBufferLength | int? |  |


### CharacteristicPermission

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| readEncryptionRequired | bool? | 加密读请求 |
| readable | bool? | 可读 |
| writeEncryptionRequired | bool? | 加密写请求 |
| writeable | bool? | 可写 |


### CharacteristicProperties

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| indicate | bool? | 回包 |
| notify | bool? | 订阅 |
| read | bool? | 读 |
| write | bool? | 写 |
| writeNoResponse | bool? | 无回复写 |


### CheckGameLiveEnabledOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<CheckGameLiveEnabledSuccessCallbackOption\> | 接口调用成功的回调函数 |


### CheckGameLiveEnabledSuccessCallbackOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 错误信息 |
| isEnabled | bool | 用户是否有直播权限 |


### CheckIsAddedToMyMiniProgramOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<CheckIsAddedToMyMiniProgramSuccessCallbackResult\> | 接口调用成功的回调函数 |


### CheckIsAddedToMyMiniProgramSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| added | bool | 是否被添加至 「我的小程序」 |
| errMsg | string |  |


### CheckSessionOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ChooseFile

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| name | string | 选择的文件名称 |
| path | string | 本地临时文件路径 (本地路径) |
| size | double | 本地临时文件大小，单位 B |
| time | long | 选择的文件的会话发送时间，Unix时间戳，工具暂不支持此属性 |
| type | string |  |


### ChooseImageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| count | double? | 最多可以选择的图片张数 |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| sizeType | Array |  |
| sourceType | Array |  |
| success | Action\<ChooseImageSuccessCallbackResult\> | 接口调用成功的回调函数 |


### ChooseImageSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFilePaths | string[] | 图片的本地临时文件路径列表 (本地路径) |
| tempFiles | ImageFile[] |  |
| errMsg | string |  |


### ChooseMediaOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| camera | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| count | double? | 最多可以选择的文件个数，基础库2.25.0前，最多可支持9个文件，2.25.0及以后最多可支持20个文件 |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| maxDuration | double? | 拍摄视频最长拍摄时间，单位秒。时间范围为 3s 至 60s 之间。不限制相册。 |
| mediaType | Array |  |
| sizeType | string[] | 是否压缩所选文件，基础库2.25.0前仅对 mediaType 为 image 时有效，2.25.0及以后对全量 mediaType 有效 |
| sourceType | Array |  |
| success | Action\<ChooseMediaSuccessCallbackResult\> | 接口调用成功的回调函数 |


### ChooseMediaSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFiles | MediaFile[] | 本地临时文件列表 |
| type | string | 文件类型，有效值有 image 、video、mix |
| errMsg | string |  |


### ChooseMessageFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| count | double | 最多可以选择的文件个数，可以 0～100 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| extension | string[] |  |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<ChooseMessageFileSuccessCallbackResult\> | 接口调用成功的回调函数 |
| type | string |  |


### ChooseMessageFileSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFiles | ChooseFile[] | 返回选择的文件的本地临时文件对象数组 |
| errMsg | string |  |


### CleanFileCacheParams

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | string |  |
| result | ReleaseResult |  |

### ClientRect

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bottom | double | 下边界坐标，单位：px |
| height | double | 高度，单位：px |
| left | double | 左边界坐标，单位：px |
| right | double | 右边界坐标，单位：px |
| top | double | 上边界坐标，单位：px |
| width | double | 宽度，单位：px |


### CloseBLEConnectionOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |


### CloseBluetoothAdapterOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |


### CloseSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 需要被关闭的文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |


### CompressImageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| src | string | 图片路径，图片的路径，支持本地路径、代码包路径 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| compressedHeight | double? |  |
| compressedWidth | double? |  |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| quality | double? | 压缩质量，范围0～100，数值越小，质量越低，压缩率越高（仅对jpg有效）。 |
| success | Action\<CompressImageSuccessCallbackResult\> | 接口调用成功的回调函数 |


### CompressImageSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFilePath | string | 压缩后图片的临时文件路径 (本地路径) |
| errMsg | string |  |


### CopyFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| destPath | string | 目标文件路径，支持本地路径 |
| srcPath | string | 源文件路径，支持本地路径 |
| complete | Action\<FileError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<FileError\> | 接口调用失败的回调函数 |
| success | Action\<FileError\> | 接口调用成功的回调函数 |


### CopyFileParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| srcPath | string |  |
| destPath | string |  |


### CreateBLEConnectionOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |
| timeout | double? | 超时时间，单位 ms，不填表示不会超时 |


### CreateBLEPeripheralServerOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<CreateBLEPeripheralServerSuccessCallbackResult\> | 接口调用成功的回调函数 |


### CreateBLEPeripheralServerSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| server | BLEPeripheralServer |  |
| errMsg | string |  |


### CreateCameraOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| devicePosition | string | 摄像头朝向，值为 front, back |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| flash | string | 闪光灯，值为 auto, on, off |
| height | double? | 相机的高度 |
| size | string | 帧数据图像尺寸，值为 small, medium, large |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |
| width | double? | 相机的宽度 |
| x | double? | 相机的左上角横坐标 |
| y | double? | 相机的左上角纵坐标 |


### CreateOpenSettingButtonOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| style | OptionStyle | 按钮的样式 |
| type | string |  |
| image | string | 按钮的背景图片，仅当 type 为 `image` 时有效 |
| text | string | 按钮上的文本，仅当 type 为 `text` 时有效 |


### CustomStyle

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| left | int | 原生模板广告组件的左上角横坐标 |
| top | int | 原生模板广告组件的左上角纵坐标 |
| width | int | 原生模板广告组件的宽度 |


### DataType

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| type | double | 见type表格说明 |
| subKey | string | 部分type需要传，见type表格说明 |


### Descriptor

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| uuid | string | Descriptor 的 UUID |
| permission | DescriptorPermission | 描述符的权限 |
| value | byte[] | 描述符数据 |
| arrayBufferLength | int? |  |


### DescriptorPermission

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| read | bool? | 读 |
| write | bool? | 写 |


### DeviceInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| abi | string | 应用（微信APP）二进制接口类型（仅 Android 支持） |
| benchmarkLevel | double | 设备性能等级（仅 Android 支持）。取值为：-2 或 0（该设备无法运行小游戏），-1（性能未知），&gt;=1（设备性能值，该值越高，设备性能越好，目前最高不到50） |
| brand | string | 设备品牌 |
| cpuType | string |  |
| deviceAbi | string |  |
| memorySize | string |  |
| model | string | 设备型号。新机型刚推出一段时间会显示unknown，微信会尽快进行适配。 |
| platform | string | 客户端平台 |
| system | string | 操作系统及版本 |


### DownloadFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| url | string | 下载资源的 url |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| filePath | string |  |
| header | Dictionary\<string, string\> | HTTP 请求的 Header，Header 中不能设置 Referer |
| success | Action\<DownloadFileSuccessCallbackResult\> | 接口调用成功的回调函数 |
| timeout | double? |  |


### DownloadFileSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 用户文件路径 (本地路径)。传入 filePath 时会返回，跟传入的 filePath 一致 |
| profile | RequestProfile |  |
| statusCode | double | 开发者服务器返回的 HTTP 状态码 |
| tempFilePath | string | 临时文件路径 (本地路径)。没传入 filePath 指定文件存储路径时会返回，下载后的文件会存储到一个临时文件 |
| errMsg | string |  |


### DownloadHandlerM233AssetBundle

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isDone | bool |  |


### DownloadTaskOnHeadersReceivedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| header | Dictionary\<string, string\> | 开发者服务器返回的 HTTP Response Header |


### DownloadTaskOnProgressUpdateListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| progress | double | 下载进度百分比 |
| totalBytesExpectedToWrite | double | 预期需要下载的数据总长度，单位 Bytes |
| totalBytesWritten | double | 已经下载的数据长度，单位 Bytes |


### EnterOptionsGame

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| apiCategory | string |  |
| query | Dictionary\<string, string\> | 启动小游戏的 query 参数 |
| referrerInfo | EnterOptionsGameReferrerInfo | 来源信息。从另一个小程序、公众号或 App 进入小程序时返回。否则返回 `{}`。(参见后文注意) |
| scene | double | 启动小游戏的场景值 |
| chatType | double? |  |
| shareTicket | string | shareTicket |


### EnterOptionsGameReferrerInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 来源小程序、公众号或 App 的 appId |
| extraData | Dictionary\<string, string\> | 来源小程序传过来的数据，scene=1037或1038时支持 |
| gameLiveInfo | GameLiveInfo | 从小游戏直播间里的挂件入口打开小游戏时，开发者可从启动参数中获取当前直播的直播间Id和直播者openId |


### EntryItem

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 压缩包内文件路径 |
| encoding | string |  |
| length | double? | 指定文件的长度，如果不指定，则读到文件末尾。有效范围：[1, fileLength]。单位：byte |
| position | double? | 从文件指定位置开始读，如果不指定，则从文件头开始读。读取的范围应该是左闭右开区间 [position, position+length)。有效范围：[0, fileLength - 1]。单位：byte |


### Error

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| message | string | 错误 |
| stack | string | 错误调用堆栈 |


### ExitMiniProgramOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ExitVoIPChatOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ExtInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| url | string | 客服链接 |


### FaceAngel

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| pitch | double | 仰俯角（点头） |
| roll | double | 翻滚角（左右倾） |
| yaw | double | 偏航角（摇头） |


### FaceConf

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| global | double | 整体可信度 |
| leftEye | double | 左眼可信度 |
| mouth | double | 嘴巴可信度 |
| nose | double | 鼻子可信度 |
| rightEye | double | 右眼可信度 |


### FaceDetectOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| frameBuffer | byte[] | 图像像素点数据，每四项表示一个像素点的 RGBA |
| arrayBufferLength | int? |  |
| height | double | 图像高度 |
| width | double | 图像宽度 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| enableAngle | bool? | 是否返回当前图像的人脸角度信息 |
| enableConf | bool? | 是否返回当前图像的人脸的置信度（可表示器官遮挡情况） |
| enableMultiFace | bool? | 是否返回多张人脸的信息 |
| enablePoint | bool? | 是否返回当前图像的人脸（106 个点） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<FaceDetectSuccessCallbackResult\> | 接口调用成功的回调函数 |


### FaceDetectSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| angleArray | FaceAngel | 人脸角度信息，取值范围 [-1, 1]，数值越接近 0 表示越正对摄像头 |
| confArray | FaceConf | 人脸置信度，取值范围 [0, 1]，数值越大置信度越高（遮挡越少） |
| detectRect | Dictionary\<string, string\> | 脸部方框数值，对象包含 height, width, originX, originY 四个属性 (origin 为方框左上角坐标) |
| faceInfo | Dictionary\<string, string\> | 多人模式（enableMultiFace）下的人脸信息，每个对象包含上述其它属性 |
| pointArray | Dictionary\<string, string\> | 标记人脸轮廓的 106 个点位置数组，数组每个对象包含 x 和 y |
| x | double | 脸部中心点横坐标，检测不到人脸则为 -1 |
| y | double | 脸部中心点纵坐标，检测不到人脸则为 -1 |
| errMsg | string |  |


### FileCacheCommonParams

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | string |  |
| result | bool |  |


### FileError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### FileItem

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| createTime | long | 文件保存时的时间戳，从1970/01/01 08:00:00 到当前时间的秒数 |
| filePath | string | 文件路径 (本地路径) |
| size | double | 本地文件大小，以字节为单位 |


### FileSystemManagerCloseOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 需要被关闭的文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |


### FrameDataOptions

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | byte[] | 帧数据 |
| arrayBufferLength | int? |  |
| height | double | 帧数据高度 |
| pkDts | double | 帧原始 dts |
| pkPts | double | 帧原始 pts |
| width | double | 帧数据宽度 |


### FstatOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |


### FstatSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| stats | Stats |  |
| errMsg | string |  |


### FstatSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |


### FtruncateOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| length | double | 截断位置，默认0。如果 length 小于文件长度（单位：字节），则只有前面 length 个字节会保留在文件中，其余内容会被删除；如果 length 大于文件长度，则会对其进行扩展，并且扩展部分将填充空字节（'\0'） |


### FtruncateSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| length | double | 截断位置，默认0。如果 length 小于文件长度（单位：字节），则只有前面 length 个字节会保留在文件中，其余内容会被删除；如果 length 大于文件长度，则会对其进行扩展，并且扩展部分将填充空字节（'\0'） |


### GameClubButtonStyle

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| left | int |  |
| top | int |  |
| width | int |  |
| height | int |  |
| backgroundColor | string |  |
| borderColor | string |  |
| borderWidth | int |  |
| borderRadius | int |  |
| color | string |  |
| textAlign | GameClubButtonTextAlign |  |
| fontSize | int |  |
| lineHeight | int |  |

- GameClubButtonTextAlign 枚举类型的取值：
  - left：居左
  - center：居中
  - right：居右

### GameLiveInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| streamerOpenId | string | 直播者 openId |
| feedId | string | 直播间 id |


### GameLiveState

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isLive | bool | 是否正在直播 |


### GameRecorderCallback

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| eventType | string |  |
| result | string |  |


### GameRecorderCallbackRes

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| currentTime | float |  |
| code | int |  |
| message | string |  |
| duration | float |  |


### GameRecorderStartOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bitrate | double? | 视频比特率（kbps），默认值1000，最大值 3000，最小值 600 |
| duration | double? | 视频的时长限制，单位为秒（s）。最大值 7200，最小值 5，到达指定时长后不会再录入。但还需要手动调用 GameRecorder.stop() 来结束录制。 |
| fps | double? | 视频 fps |
| gop | double? | 视频关键帧间隔 |


### GeneralCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 错误信息 |


### GetAvailableAudioSourcesOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetAvailableAudioSourcesSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetAvailableAudioSourcesSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| audioSources | Array |  |
| errMsg | string |  |


### GetBackgroundFetchDataOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fetchType | string | 缓存数据类别，取值为 periodic 或 pre |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetBackgroundFetchDataSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBackgroundFetchDataSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fetchedData | string | 缓存数据 |
| path | string | 小程序页面路径 |
| query | string | 传给页面的 query 参数 |
| scene | double | 进入小程序的场景值 |
| timeStamp | long | 客户端拿到缓存数据的时间戳 ms。(iOS 时间戳存在异常，8.0.27 修复) |
| errMsg | string |  |


### GetBackgroundFetchTokenOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetBackgroundFetchTokenSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBackgroundFetchTokenSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 接口调用结果 |
| token | string | 自定义的登录态 |


### GetBatteryInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetBatteryInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBatteryInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isCharging | bool | 是否正在充电中 |
| level | double | 设备电量，范围 1 - 100 |
| errMsg | string |  |


### GetBatteryInfoSyncResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isCharging | bool | 是否正在充电中 |
| level | double | 设备电量，范围 1 - 100 |


### GetBeaconsOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BeaconError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BeaconError\> | 接口调用失败的回调函数 |
| success | Action\<GetBeaconsSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBeaconsSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| beacons | BeaconInfo[] | Beacon 设备列表 |
| errMsg | string |  |


### GetBLEDeviceCharacteristicsOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id。需要已经通过 tj.createBLEConnection 建立连接 |
| serviceId | string | 蓝牙服务 UUID。需要先调用 tj.getBLEDeviceServices 获取 |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<GetBLEDeviceCharacteristicsSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBLEDeviceCharacteristicsSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristics | BLECharacteristic[] | 设备特征列表 |
| errMsg | string |  |


### GetBLEDeviceRSSIOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetBLEDeviceRSSISuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBLEDeviceRSSISuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| RSSI | double | 信号强度，单位 dBm |
| errMsg | string |  |


### GetBLEDeviceServicesOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id。需要已经通过 tj.createBLEConnection 建立连接 |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<GetBLEDeviceServicesSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBLEDeviceServicesSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| services | BLEService[] | 设备服务列表 |
| errMsg | string |  |


### GetBLEMTUOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<GetBLEMTUSuccessCallbackResult\> | 接口调用成功的回调函数 |
| writeType | string |  |


### GetBLEMTUSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| mtu | double | 最大传输单元 |
| errMsg | string |  |


### GetBluetoothAdapterStateOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<GetBluetoothAdapterStateSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBluetoothAdapterStateSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| available | bool | 蓝牙适配器是否可用 |
| discovering | bool | 是否正在搜索设备 |
| errMsg | string |  |


### GetBluetoothDevicesOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<GetBluetoothDevicesSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetBluetoothDevicesSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| devices | BlueToothDevice[] | UUID 对应的已连接设备列表 |
| errMsg | string |  |


### GetChannelsLiveInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| finderUserName | string | 视频号 id，以“sph”开头的id，可在视频号助手获取 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| endTime | double? |  |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| startTime | double? |  |
| success | Action\<GetChannelsLiveInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetChannelsLiveInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| description | string | 直播主题 |
| feedId | string | 直播 feedId |
| headUrl | string | 视频号头像 |
| nickname | string | 视频号昵称 |
| nonceId | string | 直播 nonceId |
| otherInfos | string[] |  |
| replayStatus | double |  |
| status | double |  |
| errMsg | string |  |


### GetChannelsLiveNoticeInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| finderUserName | string | 视频号 id，以“sph”开头的id，可在视频号助手获取 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetChannelsLiveNoticeInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetChannelsLiveNoticeInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| headUrl | string | 直播封面 |
| nickname | string | 视频号昵称 |
| noticeId | string | 预告 id |
| otherInfos | string[] |  |
| reservable | bool | 是否可预约 |
| startTime | string | 开始时间 |
| status | double | 预告状态：0可用 1取消 2已用 |
| errMsg | string |  |


### GetClipboardDataOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetClipboardDataSuccessCallbackOption\> | 接口调用成功的回调函数 |


### GetClipboardDataSuccessCallbackOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | string | 剪贴板的内容 |
| errMsg | string |  |


### GetConnectedBluetoothDevicesOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| services | string[] | 蓝牙设备主服务的 UUID 列表（支持 16/32/128 位 UUID） |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<GetConnectedBluetoothDevicesSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetConnectedBluetoothDevicesSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| devices | BluetoothDeviceInfo[] | 搜索到的设备列表 |
| errMsg | string |  |


### GetExtConfigOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetExtConfigSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetExtConfigSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| extConfig | Dictionary\<string, string\> | 第三方平台自定义的数据 |
| errMsg | string |  |


### GetFileInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要读取的文件路径 (本地路径) |


### GetFileInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| size | double | 文件大小，以字节为单位 |
| errMsg | string |  |


### GetFontParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fallbackUrl | string | 要读取的文件的路径 (本地路径) |


### GetFontResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| binData | byte[] | 如果返回二进制，则数据在这个字段 |
| byteLength | int |  |
| ascent | float |  |
| descent | float |  |
| lineGap | float |  |
| unitsPerEm | int |  |


### GetFuzzyLocationOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetFuzzyLocationSuccessCallbackResult\> | 接口调用成功的回调函数 |
| type | string |  |


### GetFuzzyLocationSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| latitude | double | 纬度，范围为 -90~90，负数表示南纬 |
| longitude | double | 经度，范围为 -180~180，负数表示西经 |
| errMsg | string |  |


### GetGameClubDataOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| dataTypeList | DataType[] | 需要获取的数据指标的对象数组 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetGameClubDataSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetGameClubDataSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cloudID | string | 敏感数据对应的云 ID，开通云开发的小程序才会返回，可通过云调用直接获取开放数据 |
| encryptedData | string | 包括 GameClubData 在内的加密数据，详见加密数据解密算法 |
| iv | string | 加密算法的初始向量 |
| signature | string | 使用 sha1( rawData + sessionkey ) 得到字符串，用于校验用户信息 |
| errMsg | string |  |


### GetGroupEnterInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetGroupEnterInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetGroupEnterInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cloudID | string |  |
| encryptedData | string | 包括敏感数据在内的完整转发信息的加密数据，详细见加密数据解密算法 |
| errMsg | string | 错误信息 |
| iv | string | 加密算法的初始向量，详细见加密数据解密算法 |


### GetInferenceEnvInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetInferenceEnvInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetInferenceEnvInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| ver | string | AI推理引擎版本 |
| errMsg | string |  |


### GetLocalIPAddressOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetLocalIPAddressSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetLocalIPAddressSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 错误信息 |
| localip | string | 本机局域网IP地址 |
| netmask | string | 本机局域网子网掩码，基础库 2.24.0 开始支持 |


### GetLogManagerOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| level | double? |  |


### GetNetworkTypeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetNetworkTypeSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetNetworkTypeSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| hasSystemProxy | bool |  |
| networkType | string |  |
| signalStrength | double | 信号强弱，单位 dbm |
| errMsg | string |  |


### GetPrivacySettingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetPrivacySettingSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetPrivacySettingSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| needAuthorization | bool | 是否需要用户授权隐私协议（如果开发者没有在[mp后台-设置-服务内容声明-用户隐私保护指引]中声明隐私收集类型则会返回false；如果开发者声明了隐私收集，且用户之前同意过隐私协议则会返回false；如果开发者声明了隐私收集，且用户还没同意过则返回true；如果用户之前同意过、但后来小程序又新增了隐私收集类型也会返回true） |
| privacyContractName | string | 隐私授权协议的名称 |
| errMsg | string |  |


### GetSavedFileListSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fileList | FileItem[] | 文件数组 |
| errMsg | string |  |


### GetScreenBrightnessOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetScreenBrightnessSuccessCallbackOption\> | 接口调用成功的回调函数 |


### GetScreenBrightnessSuccessCallbackOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | double | 屏幕亮度值，范围 0 ~ 1，0 最暗，1 最亮 |
| errMsg | string |  |


### GetScreenRecordingStateOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetScreenRecordingStateSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetScreenRecordingStateSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| state | string |  |
| errMsg | string |  |


### GetSettingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetSettingSuccessCallbackResult\> | 接口调用成功的回调函数 |
| withSubscriptions | bool? |  |


### GetSettingSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| authSetting | AuthSetting |  |
| subscriptionsSetting | SubscriptionsSetting |  |
| miniprogramAuthSetting | AuthSetting |  |
| errMsg | string |  |


### GetShareInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| shareTicket | string | shareTicket |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetGroupEnterInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |
| timeout | double? |  |


### GetStorageInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetStorageInfoSuccessCallbackOption\> | 接口调用成功的回调函数 |


### GetStorageInfoSuccessCallbackOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| currentSize | double | 当前占用的空间大小, 单位 KB |
| keys | string[] | 当前 storage 中所有的 key |
| limitSize | double | 限制的空间大小，单位 KB |
| errMsg | string |  |


### GetStorageInfoSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| currentSize | double | 当前占用的空间大小, 单位 KB |
| keys | string[] | 当前 storage 中所有的 key |
| limitSize | double | 限制的空间大小，单位 KB |


### GetSystemInfoAsyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<SystemInfo\> | 接口调用成功的回调函数 |


### GetSystemInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<SystemInfo\> | 接口调用成功的回调函数 |


### GetTextLineHeightOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fontFamily | string | 字体名称 |
| text | string | 文本的内容 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| fontSize | double? | 字号 |
| fontStyle | string |  |
| fontWeight | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### GetUserCurrentGameliveInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetUserCurrentGameliveInfoSuccessCallbackOption\> | 接口调用成功的回调函数 |


### GetUserCurrentGameliveInfoSuccessCallbackOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| feedIdList | string[] | 最近几场直播的 feedId 列表 |


### GetUserGameLiveDetailsOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| feedIdList | string[] | 要查询的直播的id |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetUserGameLiveDetailsSuccessCallbackOption\> | 接口调用成功的回调函数 |


### GetUserGameLiveDetailsSuccessCallbackOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| encryptedData | string | 包括敏感数据在内的完整转发信息的加密数据，详细见加密数据解密算法  |
| iv | string | 加密算法的初始向量，详细见加密数据解密算法 |
| cloudID | string | 敏感数据对应的云 ID，开通云开发的小程序才会返回，可通过云调用直接获取开放数据，详细见云调用直接获取开放数据 |
| feedIdList | string[] | 最近几场直播的 feedId 列表 |
| errMsg | string | 错误信息 |


### GetUserInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| lang | string |  |
| success | Action\<GetUserInfoSuccessCallbackResult\> | 接口调用成功的回调函数 |
| withCredentials | bool? | 是否带上登录态信息。当 withCredentials 为 true 时，要求此前有调用过 tj.login 且登录态尚未过期，此时返回的数据会包含 encryptedData, iv 等敏感信息；当 withCredentials 为 false 时，不要求有登录态，返回的数据不包含 encryptedData, iv 等敏感信息。 |


### GetUserInfoSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cloudID | string |  |
| encryptedData | string | 包括敏感数据在内的完整用户信息的加密数据，详见 用户数据的签名验证和加解密 |
| iv | string | 加密算法的初始向量，详见 用户数据的签名验证和加解密 |
| rawData | string | 不包括敏感信息的原始数据字符串，用于计算签名 |
| signature | string | 使用 sha1( rawData + sessionkey ) 得到字符串，用于校验用户信息，详见 用户数据的签名验证和加解密 |
| userInfo | UserInfo |  |
| errMsg | string |  |


### GetUserInteractiveStorageFailCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double |  |
| errMsg | string | 错误信息 |


### GetUserInteractiveStorageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| keyList | string[] | 要获取的 key 列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GetUserInteractiveStorageFailCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetUserInteractiveStorageSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetUserInteractiveStorageSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cloudID | string | 敏感数据对应的云 ID，开通云开发的小程序才会返回，可通过云调用直接获取开放数据，详细见云调用直接获取开放数据 |
| encryptedData | string | 加密数据，包含互动型托管数据的值。解密后的结果为一个 `KVDataList`，每一项为一个 `KVData`。 用户数据的签名验证和加解密 |
| iv | string | 加密算法的初始向量，详见 用户数据的签名验证和加解密 |
| errMsg | string |  |


### GetUserRecentGameLiveInfoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetUserGameLiveDetailsSuccessCallbackOption\> | 接口调用成功的回调函数 |


### GetWeRunDataOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GetWeRunDataSuccessCallbackResult\> | 接口调用成功的回调函数 |


### GetWeRunDataSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cloudID | string |  |
| encryptedData | string | 包括敏感数据在内的完整用户信息的加密数据，详细见加密数据解密算法。解密后得到的数据结构见后文 |
| iv | string | 加密算法的初始向量，详细见加密数据解密算法 |
| errMsg | string |  |


### HideKeyboardOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### HideLoadingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| noConflict | bool? |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### HideShareMenuOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| menus | string[] |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### HideToastOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| noConflict | bool? |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ImageData

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | int[] | 一维数组，包含以 RGBA 顺序的数据，数据使用 0 至 255（包含）的整数表示 |
| height | double | 使用像素描述 ImageData 的实际高度 |
| width | double | 使用像素描述 ImageData 的实际宽度 |


### ImageFile

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 本地临时文件路径 (本地路径) |
| size | double | 本地临时文件大小，单位 B |


### InitFaceDetectOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### InnerAudioContextOnErrorListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double |  |
| errMsg | string |  |


### InnerAudioContextParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| src | string |         /// 音频资源的地址，用于直接播放。可以设置为网络地址，或者unity中的本地路径如 Assets/xx.wav，运行时会自动和配置的音频地址前缀做拼接得到最终线上地址
 |
| loop | bool |         /// 是否循环播放,默认为 false
 |
| startTime | float |         /// 开始播放的位置（单位：s），默认为 0
 |
| autoplay | bool |         /// 是否自动开始播放，默认为 false
 |
| volume | float |         /// 音量。范围 0~1。默认为 1
 |
| playbackRate | float |         /// 播放速度。范围 0.5-2.0，默认为 1。
 |
| needDownload | bool |         /// 下载音频，设置为true后，会完全下载后再触发OnCanplay，方便后续音频复用，避免延迟
 |


### IsBluetoothDevicePairedOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### JoinVoIPChatError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### JoinVoIPChatOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| groupId | string | 小游戏内此房间/群聊的 ID。同一时刻传入相同 groupId 的用户会进入到同个实时语音房间。 |
| nonceStr | string | 验证所需的随机字符串 |
| signature | string | 签名，用于验证小游戏的身份 |
| timeStamp | long | 验证所需的时间戳 |
| complete | Action\<JoinVoIPChatError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<JoinVoIPChatError\> | 接口调用失败的回调函数 |
| forceCellularNetwork | bool? |  |
| muteConfig | MuteConfig | 静音设置 |
| roomType | string |  |
| success | Action\<JoinVoIPChatSuccessCallbackResult\> | 接口调用成功的回调函数 |


### JoinVoIPChatSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double | 错误码 |
| errMsg | string | 调用结果 |
| openIdList | string[] | 在此通话中的成员 openId 名单 |


### KVData

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 数据的 key |
| value | string | 数据的 value |


### LaunchEvent

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| type | LaunchEventType | 启动阶段类型 |
| costTimeMs | int | 当前阶段耗时 |
| runTimeMs | int | 自插件启动后总运行时间 |
| needDownloadDataPackage | bool | 是否需要下载资源包 |
| loadDataPackageFromSubpackage | bool | 首包资源是否作为小游戏代码分包下载 |
| isVisible | bool | 当前阶段完成时是否处于前台 |
| useCodeSplit | bool | 是否开启了代码分包 |
| isHighPerformance | bool | 是否iOS高性能模式 |

- LaunchEventType 启动阶段类型枚举值
  - launchPlugin：插件启动
  - loadWasm：下载wasm代码
  - compileWasm：编译wasm
  - loadAssets：下载首包资源
  - readAssets：读取首包资源
  - prepareGame：引擎初始化(callmain)

### LaunchOptionsGame

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | Dictionary\<string, string\> | 启动小游戏的 query 参数 |
| referrerInfo | EnterOptionsGameReferrerInfo | 来源信息。从另一个小程序、公众号或 App 进入小程序时返回。否则返回 `{}`。(参见后文注意) |
| scene | double | 启动小游戏的场景值 |
| chatType | double? |  |
| shareTicket | string | shareTicket |


### LaunchProgressParams

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | string |  |
| res | string |  |


### LocalInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| address | string | 接收消息的 socket 的地址 |
| family | string | 使用的协议族，为 IPv4 或者 IPv6 |
| port | int | 端口号 |


### LoginOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<RequestFailCallbackErr\> | 接口调用失败的回调函数 |
| success | Action\<LoginSuccessCallbackResult\> | 接口调用成功的回调函数 |
| timeout | double? |  |


### LoginSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| code | string | 用户登录凭证（有效期五分钟）。开发者需要在开发者服务器后台调用 code2Session，使用 code 换取 openid、unionid、session_key 等信息 |
| errMsg | string |  |


### MakeBluetoothPairOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| pin | string | pin 码，Base64 格式。 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |
| timeout | double? | 超时时间，单位 ms |


### ManufacturerData

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| manufacturerId | string | 制造商ID，0x 开头的十六进制 |
| manufacturerSpecificData | byte[] | 制造商信息 |
| arrayBufferLength | int? |  |


### MediaFile

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| duration | double | 视频的时间长度 |
| fileType | string |  |
| height | double | 视频的高度 |
| size | double | 本地临时文件大小，单位 B |
| tempFilePath | string | 本地临时文件路径 (本地路径) |
| thumbTempFilePath | string | 视频缩略图临时文件路径 |
| width | double | 视频的宽度 |


### MediaSource

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| url | string | 图片或视频的地址 |
| poster | string | 视频的封面图片 |
| type | string |  |


### MidasFriendPaymentError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### MidasPaymentError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### MidasPaymentGameItemError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### MiniProgram

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 小程序 appId |
| envVersion | string |  |
| version | string |  |


### MkdirParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| dirPath | string | 创建的目录路径 (本地路径) |


### MuteConfig

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| muteEarphone | bool? | 是否静音耳机 |
| muteMicrophone | bool? | 是否静音麦克风 |


### NavigateToMiniProgramOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 要打开的小程序 appId |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| envVersion | string |  |
| extraData | Dictionary\<string, string\> | 需要传递给目标小程序的数据，目标小程序可在 `App.onLaunch`，`App.onShow` 中获取到这份数据。如果跳转的是小游戏，可以在 tj.onShow、tj.getLaunchOptionsSync 中可以获取到这份数据数据。 |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| noRelaunchIfPathUnchanged | bool? |  |
| path | string | 打开的页面路径，如果为空则打开首页。path 中 ? 后面的部分会成为 query，在小程序的 `App.onLaunch`、`App.onShow` 和 `Page.onLoad` 的回调函数或小游戏的 tj.onShow 回调函数、tj.getLaunchOptionsSync 中可以获取到 query 数据。对于小游戏，可以只传入 query 部分，来实现传参效果，如：传入 "?foo=bar"。 |
| shortLink | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### NetworkStatus

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isConnected | bool | 当前是否有网络连接 |
| networkType | string | 网络类型 |


### NotifyBLECharacteristicValueChangeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristicId | string | 蓝牙特征的 UUID |
| deviceId | string | 蓝牙设备 id |
| serviceId | string | 蓝牙特征对应服务的 UUID |
| state | bool | 是否启用 notify |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |
| type | string |  |


### OnAccelerometerChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| x | double | X 轴 |
| y | double | Y 轴 |
| z | double | Z 轴 |


### OnAddToFavoritesListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| disableForward | bool | 禁止收藏后长按转发，默认 false |
| imageUrl | string | 转发显示图片的链接，可以是网络图片路径或本地图片文件路径或相对代码包根目录的图片文件路径。显示图片长宽比是 5:4 |
| query | string |  |
| title | string | 收藏标题，不传则默认使用当前小游戏的昵称。 |


### OnBackgroundFetchDataListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fetchType | string | 缓存数据类别，取值为 periodic 或 pre |
| fetchedData | string | 缓存数据 |
| path | string | 小游戏页面路径（一般不需要传，除非使用到小游戏独立分包） |
| query | string | 传给页面的 query 参数 |
| scene | double | 进入小游戏的场景值 |
| timeStamp | long | 客户端拿到缓存数据的时间戳 |


### OnBeaconServiceChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| available | bool | 服务目前是否可用 |
| discovering | bool | 目前是否处于搜索状态 |


### OnBeaconUpdateListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| beacons | BeaconInfo[] | 当前搜寻到的所有 Beacon 设备列表 |


### OnBLECharacteristicValueChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristicId | string | 蓝牙特征的 UUID |
| deviceId | string | 蓝牙设备 id |
| serviceId | string | 蓝牙特征对应服务的 UUID |
| value | byte[] | 特征最新的值 |


### OnBLEConnectionStateChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| connected | bool | 是否处于已连接状态 |
| deviceId | string | 蓝牙设备 id |


### OnBLEMTUChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| mtu | double | 最大传输单元 |


### OnBLEPeripheralConnectionStateChangedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| connected | bool | 连接目前状态 |
| deviceId | string | 连接状态变化的设备 id |
| serverId | string | server 的 UUID |


### OnBluetoothAdapterStateChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| available | bool | 蓝牙适配器是否可用 |
| discovering | bool | 蓝牙适配器是否处于搜索状态 |


### OnBluetoothDeviceFoundListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| devices | BlueToothDevice[] | 新搜索到的设备列表 |


### OnCameraFrameCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | byte[] | 图像像素点数据，一维数组，每四项表示一个像素点的 rgba |
| height | int | 图像数据矩形的高度 |
| width | int | 图像数据矩形的宽度 |


### OnCharacteristicReadRequestListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | double | 唯一标识码，调用 writeCharacteristicValue 时使用 |
| characteristicId | string | 蓝牙特征的 UUID |
| serviceId | string | 蓝牙特征对应服务的 UUID |


### OnCharacteristicSubscribedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristicId | string | 蓝牙特征的 UUID |
| serviceId | string | 蓝牙特征对应服务的 UUID |


### OnCharacteristicWriteRequestListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | double | 唯一标识码，调用 writeCharacteristicValue 时使用 |
| characteristicId | string | 蓝牙特征的 UUID |
| serviceId | string | 蓝牙特征对应服务的 UUID |
| value | byte[] | 请求写入特征的二进制数据值 |
| arrayBufferLength | int? |  |


### OnCheckForUpdateListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| hasUpdate | bool | 是否有新版本 |


### OnCompassChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| accuracy | string |  |
| direction | double | 面对的方向度数 |


### OnCopyUrlListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | string | 用短链打开小程序时当前页面携带的查询字符串。小程序中使用时，应在进入页面时调用 `tj.onCopyUrl` 自定义 `query`，退出页面时调用 `tj.offCopyUrl`，防止影响其它页面。 |


### OnDeviceMotionChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| alpha | double | 当 手机坐标 X/Y 和 地球 X/Y 重合时，绕着 Z 轴转动的夹角为 alpha，范围值为 [0, 2*PI)。逆时针转动为正。 |
| beta | double | 当手机坐标 Y/Z 和地球 Y/Z 重合时，绕着 X 轴转动的夹角为 beta。范围值为 [-1*PI, PI) 。顶部朝着地球表面转动为正。也有可能朝着用户为正。 |
| gamma | double | 当手机 X/Z 和地球 X/Z 重合时，绕着 Y 轴转动的夹角为 gamma。范围值为 [-1*PI/2, PI/2)。右边朝着地球表面转动为正。 |


### OnDeviceOrientationChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | string |  |


### OnFrameRecordedBufferCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| frameBufferLength | long | 录音分片数据长度 |
| isLastFrame | bool | 当前帧是否正常录音结束前的最后一帧 |


### OnFrameRecordedCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| frameBuffer | byte[] | 录音分片数据 |
| isLastFrame | bool | 当前帧是否正常录音结束前的最后一帧 |


### OnGameLiveStateChangeCallbackResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | string |  |


### OnGameLiveStateChangeCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| state | string |  |
| feedId | string | 当前直播id，只在 state 是 start 时会返回 (基础库v2.19.2开始支持) |


### OnGyroscopeChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| x | double | x 轴的角速度 |
| y | double | y 轴的角速度 |
| z | double | z 轴的角速度 |


### OnHandoffListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | string | 需要传递给接力客户端的 query |


### OnHeadersReceivedCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| header | Dictionary\<string, string\> | 开发者服务器返回的 HTTP Response Header |


### OnKeyboardHeightChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| height | double | 键盘高度 |


### OnKeyboardInputListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | string | 键盘输入的当前值 |


### OnKeyDownListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| code | string | 同 Web 规范 KeyEvent code 属性 |
| key | string | 同 Web 规范 KeyEvent key 属性 |
| timeStamp | long | 事件触发时的时间戳 |


### OnMemoryWarningListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| level | double |  |


### OnMouseDownListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| button | double | 按键类型，0左键，1中键，2右键 |
| timeStamp | long | 事件触发时的时间戳 |
| x | double | 事件触发时鼠标所在的位置横坐标 |
| y | double | 事件触发时鼠标所在的位置纵坐标 |


### OnMouseMoveListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| movementX | double | 鼠标横坐标偏移量 |
| movementY | double | 鼠标纵坐标偏移量 |
| timeStamp | long | 事件触发时的时间戳 |
| x | double | 事件触发时鼠标所在的位置横坐标 |
| y | double | 事件触发时鼠标所在的位置纵坐标 |


### OnNetworkStatusChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isConnected | bool | 当前是否有网络连接 |
| networkType | string |  |


### OnNetworkWeakChangeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| networkType | string | 当前网络类型 |
| weakNet | bool | 当前是否处于弱网状态 |


### OnScreenRecordingStateChangedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| state | string |  |


### OnShareMessageToFriendListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 错误信息 |
| success | bool | 是否成功 |


### OnShareTimelineListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| imageUrl | string | 转发显示图片的链接，可以是网络图片路径或本地图片文件路径或相对代码包根目录的图片文件路径。（该图片用于分享到朋友圈的卡片以及从朋友圈转发到会话消息的卡片展示） |
| imagePreviewUrl | string |  |
| imagePreviewUrlId | string |  |
| imageUrlId | string | 审核通过的图片 ID，详见 使用审核通过的转发图片 |
| path | string |  |
| query | string |  |
| title | string | 转发标题，不传则默认使用当前小游戏的昵称。 |


### OnShowListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | Dictionary\<string, string\> | 查询参数 |
| referrerInfo | ResultReferrerInfo | 当场景为由从另一个小程序或公众号或App打开时，返回此字段 |
| scene | double | 场景值 |
| chatType | double? |  |
| shareTicket | string | shareTicket |


### OnStopCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| duration | double | 录音总时长，单位：ms |
| fileSize | double | 录音文件大小，单位：Byte |
| tempFilePath | string | 录音文件的临时路径 (本地路径) |


### OnTouchStartListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| changedTouches | Touch[] | 触发此次事件的触摸点列表 |
| timeStamp | long | 事件触发时的时间戳 |
| touches | Touch[] | 当前所有触摸点的列表 |


### OnUnhandledRejectionListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| reason | string | 拒绝原因，一般是一个 Error 对象 |


### OnVoIPChatInterruptedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double | 错误码 |
| errMsg | string | 调用结果（错误原因） |


### OnVoIPChatMembersChangedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double | 错误码 |
| errMsg | string | 调用结果 |
| openIdList | string[] | 还在实时语音通话中的成员 openId 名单 |


### OnVoIPChatSpeakersChangedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double | 错误码 |
| errMsg | string | 调用结果（错误原因） |
| openIdList | string[] | 还在实时语音通话中的成员 openId 名单 |


### OnVoIPChatStateChangedListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| code | double | 事件码 |
| data | Dictionary\<string, string\> | 附加信息 |
| errCode | double | 错误码 |
| errMsg | string | 调用结果 |


### OnWheelListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deltaX | double | 滚轮 x 轴方向滚动量 |
| deltaY | double | 滚轮 y 轴方向滚动量 |
| deltaZ | double | 滚轮 z 轴方向滚动量 |
| timeStamp | long | 事件触发时的时间戳 |
| x | double | 事件触发时鼠标所在的位置横坐标 |
| y | double | 事件触发时鼠标所在的位置纵坐标 |


### OnWindowResizeListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| windowHeight | double | 变化后的窗口高度，单位 px |
| windowWidth | double | 变化后的窗口宽度，单位 px |


### OpenAppAuthorizeSettingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenBluetoothAdapterOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| mode | string |  |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |


### OpenBusinessViewOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| businessType | string | 要打开的业务类型，目前仅支持 'servicecommentpage' |
| complete | Action\<GeneralCallbackResult\> | 调用成功、失败都会执行 |
| fail | Action\<GeneralCallbackResult\> | 评价失败的回调 |
| success | Action\<GeneralCallbackResult\> | 评价成功的回调 |


### OpenCardOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cardList | OpenCardRequestInfo[] | 需要打开的卡券列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenCardRequestInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cardId | string | 卡券 ID |
| code | string |  |


### OpenChannelsActivityOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| feedId | string | 视频 feedId |
| finderUserName | string | 视频号 id，以“sph”开头的id，可在视频号助手获取 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenChannelsEventOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| eventId | string | 活动 id |
| finderUserName | string | 视频号 id，以“sph”开头的id，可在视频号助手获取 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenChannelsLiveCollectionOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| openIds | string[] | 支持填写最多4个openid，该用户的直播间将在直播专区置顶显示；可不填 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenChannelsLiveOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| finderUserName | string | 视频号 id，以“sph”开头的id，可在视频号助手获取 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| feedId | string | 直播 feedId，通过 getChannelsLiveInfo 接口获取（基础库 v2.19.2 之前的版本需要填写） |
| nonceId | string | 直播 nonceId，通过 getChannelsLiveInfo 接口获取（基础库 v2.19.2 之前的版本需要填写） |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenChannelsUserProfileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| finderUserName | string | 视频号 id |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenCustomerServiceChatOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| corpId | string | 企业ID |
| extInfo | ExtInfoOption | 客服信息 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| sendMessageImg | string | 气泡消息图片 |
| sendMessagePath | string | 气泡消息小程序路径 |
| sendMessageTitle | string | 气泡消息标题 |
| showMessageCard | bool? | 是否发送小程序气泡消息 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenCustomerServiceConversationOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| sendMessageImg | string | 会话内消息卡片图片路径 |
| sendMessagePath | string | 会话内消息卡片路径 |
| sendMessageTitle | string | 会话内消息卡片标题 |
| sessionFrom | string | 会话来源。该字段会在进入客服会话时透传给开发者配置好的后台服务。该字段（utf-8编码）最长不得超过 1000 个字节（不是字符串长度），超过将被截断。 |
| showMessageCard | bool? | 是否显示会话内消息卡片，设置此参数为 true，用户进入客服会话会在右下角显示"可能要发送的小程序"提示，用户点击后可以快速发送小程序消息 |
| success | Action\<OpenCustomerServiceConversationSuccessCallbackResult\> | 接口调用成功的回调函数 |


### OpenCustomerServiceConversationSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 在客服会话内点击小程序消息卡片进入小程序时，所带的小程序打开路径 |
| query | Dictionary\<string, string\> | 在客服会话内点击小程序消息卡片进入小程序时，所带的小程序打开参数 |
| errMsg | string |  |


### OpenOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 文件路径 (本地路径) |
| flag | string |  |


### OpenPageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| openlink | string | 用于打开指定游戏内容页面的开放链接 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenPrivacyContractOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OpenSettingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<OpenSettingSuccessCallbackResult\> | 接口调用成功的回调函数 |
| withSubscriptions | bool? |  |


### OpenSettingSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| authSetting | AuthSetting |  |
| subscriptionsSetting | SubscriptionsSetting |  |
| errMsg | string |  |


### OpenSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| fd | string | 文件描述符 |
| errMsg | string |  |


### OpenSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 文件路径 (本地路径) |
| flag | string |  |


### OpenSystemBluetoothSettingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### OperateGameRecorderVideoOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| atempo | double? | 对局回放的播放速率，只能设置以下几个值: 0.3, 0.5, 1, 1.5, 2, 2.5, 3.其中1表示元素播放，小于1表示减速播放，大于1表示加速播放 |
| audioMix | bool? | 如果原始视频文件中有音频，是否与新传入的bgm混音，默认为false，表示不混音，只保留一个音轨，值为true时表示原始音频与传入的bgm混音 |
| bgm | string | 对局回放背景音乐的地址 |
| desc | string | 分享的对局回放打开后的描述内容 |
| path | string | 分享的对局回放打开后跳转小游戏的 path （独立分包路径） |
| query | string | 分享的对局回放打开后跳转小游戏的 query |
| timeRange | double[][] | 对局回放的剪辑区间，是一个二维数组，单位 ms（毫秒）。[[1000, 3000], [4000, 5000]] 表示剪辑已录制对局回放的 1-3 秒和 4-5 秒最终合成为一个 3 秒的对局回放。对局回放剪辑后的总时长最多 60 秒，即 1 分钟 |
| title | string | 分享的对局回放打开后的标题内容 |
| volume | double? | 对局回放的音量大小，最小0，最大1 |


### OptionStyle

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| backgroundColor | string | 背景颜色 |
| borderColor | string | 边框颜色 |
| borderRadius | double | 边框圆角 |
| borderWidth | double | 边框宽度 |
| color | string | 文本的颜色。格式为 6 位 16 进制数。 |
| fontSize | double | 字号 |
| height | double | 高度 |
| left | double | 左上角横坐标 |
| lineHeight | double | 文本的行高 |
| textAlign | string |  |
| top | double | 左上角纵坐标 |
| width | double | 宽度 |


### Plugin

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 插件 appId |
| version | string | 插件版本号 |


### PreviewImageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| urls | string[] | 需要预览的图片链接列表。2.2.3 起支持云文件ID。 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| current | string | 当前显示图片的链接 |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| referrerPolicy | string |  |
| showmenu | bool? |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### PreviewMediaOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| sources | MediaSource[] | 需要预览的资源列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| current | double? | 当前显示的资源序号 |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| referrerPolicy | string |  |
| showmenu | bool? |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### PrivacyAuthorizeResolveOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| eventString | string | 可以发送的事件，曝光:"exposureAuthorization"，同意:"agree"，拒绝:"disagree" |


### ReadBLECharacteristicValueOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristicId | string | 蓝牙特征的 UUID |
| deviceId | string | 蓝牙设备 id |
| serviceId | string | 蓝牙特征对应服务的 UUID |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |


### ReadCompressedFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| compressionAlgorithm | string |  |
| filePath | string | 要读取的文件的路径 (本地用户文件或代码包文件) |


### ReadCompressedFileSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | byte[] | 文件内容 |
| arrayBufferLength | int? |  |
| errMsg | string |  |


### ReadCompressedFileSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| compressionAlgorithm | string |  |
| filePath | string | 要读取的文件的路径 (本地用户文件或代码包文件) |


### ReaddirOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| dirPath | string | 要读取的目录路径 (本地路径) |


### ReaddirSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| files | string[] | 指定目录下的文件名数组。 |
| errMsg | string |  |


### ReadFileParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要读取的文件的路径 (本地路径) |
| encoding | string | 指定读取文件的字符编码，如果不传 encoding，则以 ArrayBuffer 格式读取文件的二进制内容 |
| position | long? | 从文件指定位置开始读，如果不指定，则从文件头开始读。读取的范围应该是左闭右开区间 [position, position+length)。有效范围：[0, fileLength - 1]。单位：byte |
| length | long? | 指定文件的长度，如果不指定，则读到文件末尾。有效范围：[1, fileLength]。单位：byte |


### ReadOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| arrayBuffer | byte[] | 数据写入的缓冲区，必须是 ArrayBuffer 实例 |
| arrayBufferLength | int? |  |
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| length | double? | 要从文件中读取的字节数，默认0 |
| offset | double? | 缓冲区中的写入偏移量，默认0 |
| position | double? | 文件读取的起始位置，如不传或传 null，则会从当前文件指针的位置读取。如果 position 是正整数，则文件指针位置会保持不变并从 position 读取文件。 |


### ReadResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| arrayBuffer | byte[] | 被写入的缓存区的对象，即接口入参的 arrayBuffer |
| arrayBufferLength | int? |  |
| bytesRead | double | 实际读取的字节数 |


### ReadSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| arrayBuffer | byte[] | 被写入的缓存区的对象，即接口入参的 arrayBuffer |
| arrayBufferLength | int? |  |
| bytesRead | double | 实际读取的字节数 |
| errMsg | string |  |


### ReadSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| arrayBuffer | byte[] | 数据写入的缓冲区，必须是 ArrayBuffer 实例 |
| arrayBufferLength | int? |  |
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| length | double? | 要从文件中读取的字节数，默认0 |
| offset | double? | 缓冲区中的写入偏移量，默认0 |
| position | double? | 文件读取的起始位置，如不传或传 null，则会从当前文件指针的位置读取。如果 position 是正整数，则文件指针位置会保持不变并从 position 读取文件。 |


### ReadZipEntryOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| entries | EntryItem[] | 要读取的压缩包内的文件列表（当传入"all" 时表示读取压缩包内所有文件） |
| filePath | string | 要读取的压缩包的路径 (本地路径) |
| encoding | string |  |


### ReadZipEntryOptionString

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要读取的压缩包的路径 (本地路径) |
| encoding | string |  |


### ReadZipEntrySuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| entries | EntriesResult | 文件读取结果。res.entries 是一个对象，key是文件路径，value是一个对象 FileItem ，表示该文件的读取结果。每个 FileItem 包含 data （文件内容） 和 errMsg （错误信息） 属性。 |
| errMsg | string |  |


### RecorderManagerStartOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| audioSource | string |  |
| duration | double? | 录音的时长，单位 ms，最大值 600000（10 分钟） |
| encodeBitRate | double? | 编码码率，有效值见下表格 |
| format | string |  |
| frameSize | double? | 指定帧大小，单位 KB。传入 frameSize 后，每录制指定帧大小的内容后，会回调录制的文件内容，不指定则不会回调。暂仅支持 mp3、pcm 格式。 |
| numberOfChannels | double? |  |
| sampleRate | double? |  |


### ReferrerInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appid | string |  |
| extraDataRaw | string | 对应JS版里的 extraData，这里序列化成JSON字符串 |

### ReleaseResult

#### 功能说明
清理文件缓存的结果，枚举变量值
- noNeedRelease：无需清理，空间足够
- exceedMax：超过最大存储容量，不清理
- releaseSuccess：清理成功

### RemoteInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| address | string | 发送消息的 socket 的地址 |
| family | string | 使用的协议族，为 IPv4 或者 IPv6 |
| port | int | 端口号 |


### RemoveSavedFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 需要删除的文件路径 (本地路径) |


### RemoveServiceOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| serviceId | string | service 的 UUID |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### RemoveStorageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| key | string | 本地缓存中指定的 key |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### RemoveUserCloudStorageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| keyList | string[] | 要删除掉 key 列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### RenameOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| newPath | string | 新文件路径，支持本地路径 |
| oldPath | string | 源文件路径，支持本地路径 |


### ReportSceneError

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |
| errCode | double |  |


### ReportSceneFailCallbackErr

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | Dictionary\<string, string\> |  |
| errMsg | string |  |


### ReportSceneOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| sceneId | double | 场景ID，在「小程序管理后台」获取 |
| complete | Action\<ReportSceneError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| costTime | double? | 此场景的耗时，单位 ms |
| dimension | Dictionary\<string, string\> | 自定义维度数据，key在「小程序管理后台」获取。只支持能够通过JSON.stringify序列化的对象，且序列化后长度不超过1024个字符 |
| fail | Action\<ReportSceneFailCallbackErr\> | 接口调用失败的回调函数 |
| metric | Dictionary\<string, string\> | 自定义指标数据，key在「小程序管理后台」获取。只支持能够通过JSON.stringify序列化的对象，且序列化后长度不超过1024个字符 |
| success | Action\<ReportSceneSuccessCallbackResult\> | 接口调用成功的回调函数 |


### ReportSceneSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | Dictionary\<string, string\> |  |
| errMsg | string |  |


### ReportUserBehaviorBranchAnalyticsOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| branchId | string | 分支ID，在「小程序管理后台」获取 |
| eventType | double | 事件类型，1：曝光； 2：点击 |
| branchDim | string | 自定义维度，基础库 v2.14.0 开始支持可选 |


### RequestAdReportShareBehaviorParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| operation | int |  |
| currentShow | int |  |
| strategy | int |  |
| inviteUser | string |  |
| inviteUserAdunit | string |  |
| shareValue | int |  |
| rewardValue | int |  |
| depositAmount | int? |  |


### RequestFailCallbackErr

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 错误信息 |
| errno | double |  |


### RequestMidasFriendPaymentOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| buyQuantity | double | 购买数量。mode=game 时必填。购买数量。 |
| currencyType | string |  |
| env | double |  |
| mode | string |  |
| nonceStr | string | 随机字符串，长度应小于 128 |
| offerId | string | 在米大师侧申请的应用 id |
| outTradeNo | string | 开发者业务订单号，每个订单号只能使用一次，重复使用会失败。要求32个字符内，只能是数字、大小写字母、符号 `_-|*@` |
| platform | string |  |
| signature | string | 签名 |
| timeStamp | long | 生成这个随机字符串的 UNIX 时间戳（精确到秒） |
| zoneId | string | 分区 ID |
| complete | Action\<MidasFriendPaymentError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<MidasFriendPaymentError\> | 接口调用失败的回调函数 |
| success | Action\<RequestMidasFriendPaymentSuccessCallbackResult\> | 接口调用成功的回调函数 |


### RequestMidasFriendPaymentSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cloudID | string | 敏感数据对应的云 ID，开通云开发的小程序才会返回，可通过云调用直接获取开放数据，详细见云调用直接获取开放数据 |
| encryptedData | string | 包括敏感数据在内的完整转发信息的加密数据，详细见加密数据解密算法 |
| errMsg | string | 错误信息 |
| iv | string | 加密算法的初始向量，详细见加密数据解密算法 |


### RequestMidasPaymentFailCallbackErr

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double | 错误码 |
| errMsg | string | 错误信息 |


### RequestMidasPaymentGameItemOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| signData | string | 支付原串 |
| paySig | string | 支付签名 |
| signature | string | 用户态签名 |
| extraInfo | string | 其他参数 |
| complete | Action\<MidasPaymentGameItemError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<MidasPaymentGameItemError\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### RequestMidasPaymentOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| currencyType | string |  |
| mode | string |  |
| offerId | string | 在米大师侧申请的应用 id |
| outTradeNo | string | 业务订单号，每个订单号只能使用一次，重复使用会失败。开发者需要确保该订单号在对应游戏下的唯一性，平台会尽可能校验该唯一性约束，但极端情况下可能会跳过对该约束的校验。要求32个字符内，只能是数字、大小写字母、符号_-|*组成，不能以下划线（)开头。建议每次调用tj.requestMidasPayment都换新的outTradeNo。若没有传入，则平台会自动填充一个，并以下划线开头 |
| buyQuantity | double? | 购买数量。mode=game 时必填。 |
| complete | Action\<MidasPaymentError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| env | double? |  |
| fail | Action\<RequestMidasPaymentFailCallbackErr\> | 接口调用失败的回调函数 |
| platform | string |  |
| success | Action\<RequestMidasPaymentSuccessCallbackResult\> | 接口调用成功的回调函数 |
| zoneId | string | 分区 ID |
| extraInfo | string | 其他参数 |


### RequestMidasPaymentSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 调用成功信息 |


### RequestProfile

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| SSLconnectionEnd | long | SSL建立完成的时间,如果不是安全连接,则值为 0 |
| SSLconnectionStart | long | SSL建立连接的时间,如果不是安全连接,则值为 0 |
| connectEnd | long | HTTP（TCP） 完成建立连接的时间（完成握手），如果是持久连接，则与 fetchStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接完成的时间。注意这里握手结束，包括安全连接建立完成、SOCKS 授权通过 |
| connectStart | long | HTTP（TCP） 开始建立连接的时间，如果是持久连接，则与 fetchStart 值相等。注意如果在传输层发生了错误且重新建立连接，则这里显示的是新建立的连接开始的时间 |
| domainLookUpEnd | long | DNS 域名查询完成的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 fetchStart 值相等 |
| domainLookUpStart | long | DNS 域名查询开始的时间，如果使用了本地缓存（即无 DNS 查询）或持久连接，则与 fetchStart 值相等 |
| downstreamThroughputKbpsEstimate | double | 评估当前网络下载的kbps |
| estimate_nettype | double | 评估的网络状态 unknown, offline, slow 2g, 2g, 3g, 4g, last/0, 1, 2, 3, 4, 5, 6 |
| fetchStart | long | 组件准备好使用 HTTP 请求抓取资源的时间，这发生在检查本地缓存之前 |
| httpRttEstimate | double | 协议层根据多个请求评估当前网络的 rtt（仅供参考） |
| peerIP | string | 当前请求的IP |
| port | int | 当前请求的端口 |
| protocol | string | 使用协议类型，有效值：http1.1, h2, quic, unknown |
| receivedBytedCount | double | 收到字节数 |
| redirectEnd | long | 最后一个 HTTP 重定向完成时的时间。有跳转且是同域名内部的重定向才算，否则值为 0 |
| redirectStart | long | 第一个 HTTP 重定向发生时的时间。有跳转且是同域名内的重定向才算，否则值为 0 |
| requestEnd | long | HTTP请求读取真实文档结束的时间 |
| requestStart | long | HTTP请求读取真实文档开始的时间（完成建立连接），包括从本地读取缓存。连接错误重连时，这里显示的也是新建立连接的时间 |
| responseEnd | long | HTTP 响应全部接收完成的时间（获取到最后一个字节），包括从本地读取缓存 |
| responseStart | long | HTTP 开始接收响应的时间（获取到第一个字节），包括从本地读取缓存 |
| rtt | double | 当次请求连接过程中实时 rtt |
| sendBytesCount | double | 发送的字节数 |
| socketReused | bool | 是否复用连接 |
| throughputKbps | double | 当前网络的实际下载kbps |
| transportRttEstimate | double | 传输层根据多个请求评估的当前网络的 rtt（仅供参考） |


### RequestSubscribeLiveActivityOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| activityType | double |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<RequestSubscribeLiveActivitySuccessCallbackResult\> | 接口调用成功的回调函数 |


### RequestSubscribeLiveActivitySuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| code | string | code |
| errMsg | string | 错误信息 |


### RequestSubscribeMessageFailCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | double | 接口调用失败错误码 |
| errMsg | string | 接口调用失败错误信息 |


### RequestSubscribeMessageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tmplIds | string[] | 需要订阅的消息模板的id的集合，一次调用最多可订阅3条消息（注意：iOS客户端7.0.6版本、Android客户端7.0.7版本之后的一次性订阅/长期订阅才支持多个模板消息，iOS客户端7.0.5版本、Android客户端7.0.6版本之前的一次订阅只支持一个模板消息）消息模板id在[微信公众平台(mp.weixin.qq.com)-功能-订阅消息]中配置。每个tmplId对应的模板标题需要不相同，否则会被过滤。 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<RequestSubscribeMessageFailCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<RequestSubscribeMessageSuccessCallbackResult\> | 接口调用成功的回调函数 |


### RequestSubscribeMessageSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 接口调用成功时errMsg值为'requestSubscribeMessage:ok' |


### RequestSubscribeSystemMessageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| msgTypeList | string[] | 系统订阅消息类型列表，一次调用最多可订阅3种类型的消息，目前支持两种类型，"SYS_MSG_TYPE_INTERACTIVE"（好友互动提醒）、"SYS_MSG_TYPE_RANK"（排行榜超越提醒） |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<RequestSubscribeMessageFailCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<RequestSubscribeSystemMessageSuccessCallbackResult\> | 接口调用成功的回调函数 |


### RequestSubscribeSystemMessageSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string | 接口调用成功时errMsg值为'requestSubscribeSystemMessage:ok' |


### RequirePrivacyAuthorizeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ReserveChannelsLiveOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| noticeId | string | 预告 id，通过 getChannelsLiveNoticeInfo 接口获取 |


### RestartMiniProgramOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| path | string | 打开的页面路径，path 中 ? 后面的部分会成为 query |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ResultReferrerInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 来源小程序或公众号或App的 appId |
| extraData | Dictionary\<string, string\> | 来源小程序传过来的数据，scene=1037或1038时支持 |


### RmdirParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| dirPath | string | 要删除的目录路径 (本地路径) |


### SafeArea

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bottom | double | 安全区域右下角纵坐标 |
| height | double | 安全区域的高度，单位逻辑像素 |
| left | double | 安全区域左上角横坐标 |
| right | double | 安全区域右下角横坐标 |
| top | double | 安全区域左上角纵坐标 |
| width | double | 安全区域的宽度，单位逻辑像素 |


### SaveFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFilePath | string | 临时存储文件路径 (本地路径) |
| filePath | string | 要存储的文件路径 (本地路径) |


### SaveFileSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| savedFilePath | string | 存储后的文件路径 (本地路径) |
| errMsg | string |  |


### SaveFileToDiskOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 待保存文件路径 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SaveImageToPhotosAlbumOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 图片文件路径，可以是临时文件路径或永久文件路径 (本地路径) ，不支持网络路径 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ScanCodeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| onlyFromCamera | bool? |  |
| scanType | Array |  |
| success | Action\<ScanCodeSuccessCallbackResult\> | 接口调用成功的回调函数 |


### ScanCodeSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| charSet | string | 所扫码的字符集 |
| path | string | 当所扫的码为当前小程序二维码时，会返回此字段，内容为二维码携带的 path |
| rawData | string | 原始数据，base64编码 |
| result | string | 所扫码的内容 |
| scanType | string |  |
| errMsg | string |  |


### SetBackgroundFetchTokenOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| token | string | 自定义的登录态 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetBLEMTUFailCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| mtu | double | 最终协商的 MTU 值。如果协商失败则无此参数。安卓客户端 8.0.9 开始支持。 |


### SetBLEMTUOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| deviceId | string | 蓝牙设备 id |
| mtu | double | 最大传输单元。设置范围为 (22,512) 区间内，单位 bytes |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<SetBLEMTUFailCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<SetBLEMTUSuccessCallbackResult\> | 接口调用成功的回调函数 |


### SetBLEMTUSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| mtu | double | 最终协商的 MTU 值，与传入参数一致。安卓客户端 8.0.9 开始支持。 |
| errMsg | string |  |


### SetClipboardDataOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | string | 剪贴板的内容 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetDeviceOrientationOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetEnableDebugOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| enableDebug | bool | 是否打开调试 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetInnerAudioOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| mixWithOther | bool? | 是否与其他音频混播，设置为 true 之后，不会终止其他应用或微信内的音乐 |
| obeyMuteSwitch | bool? | （仅在 iOS 生效）是否遵循静音开关，设置为 false 之后，即使是在静音模式下，也能播放声音 |
| speakerOn | bool? | true 代表用扬声器播放，false 代表听筒播放，默认值为 true。 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetKeepScreenOnOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| keepScreenOn | bool | 是否保持屏幕常亮 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetMenuStyleOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| style | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetMessageToFriendQueryOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | string | 需要传递的字符串数据，长度需要在 128 之内 |
| shareMessageToFriendScene | double | 需要传递的代表场景的数字，需要在 0 - 50 之间 |


### SetScreenBrightnessOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | double | 屏幕亮度值，范围 0 ~ 1，0 最暗，1 最亮。在安卓端支持传入特殊值 -1，表示屏幕亮度跟随系统变化 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetStatusBarStyleOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| style | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetUserCloudStorageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| KVDataList | KVData[] | 要修改的 KV 数据列表 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### SetVisualEffectOnCaptureOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |
| visualEffect | string | 截屏/录屏时的表现，仅支持 none / hidden，传入 hidden 则表示在截屏/录屏时隐藏屏幕 |


### ShareAppMessageOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| imageUrl | string | 转发显示图片的链接，可以是网络图片路径或本地图片文件路径或相对代码包根目录的图片文件路径。显示图片长宽比是 5:4 |
| imageUrlId | string |  |
| path | string |  |
| query | string |  |
| title | string | 转发标题，不传则默认使用当前小游戏的昵称。 |
| toCurrentGroup | bool? |  |


### ShowActionSheetOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| itemList | string[] | 按钮的文字数组，数组长度最大为 6 |
| alertText | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| itemColor | string | 按钮的文字颜色 |
| success | Action\<ShowActionSheetSuccessCallbackResult\> | 接口调用成功的回调函数 |


### ShowActionSheetSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tapIndex | double | 用户点击的按钮序号，从上到下的顺序，从0开始 |
| errMsg | string |  |


### ShowKeyboardOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| confirmHold | bool | 当点击完成时键盘是否收起 |
| confirmType | string |  |
| defaultValue | string | 键盘输入框显示的默认值 |
| maxLength | double | 键盘中文本的最大长度 |
| multiple | bool | 是否为多行输入 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ShowLoadingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| title | string | 提示的内容 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| mask | bool? | 是否显示透明蒙层，防止触摸穿透 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ShowModalOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cancelColor | string | 取消按钮的文字颜色，必须是 16 进制格式的颜色字符串 |
| cancelText | string | 取消按钮的文字，最多 4 个字符 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| confirmColor | string | 确认按钮的文字颜色，必须是 16 进制格式的颜色字符串 |
| confirmText | string | 确认按钮的文字，最多 4 个字符 |
| content | string | 提示的内容 |
| editable | bool? |  |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| placeholderText | string |  |
| showCancel | bool? | 是否显示取消按钮 |
| success | Action\<ShowModalSuccessCallbackResult\> | 接口调用成功的回调函数 |
| title | string | 提示的标题 |


### ShowModalSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| cancel | bool |  |
| confirm | bool | 为 true 时，表示用户点击了确定按钮 |
| content | string | editable 为 true 时，用户输入的文本 |
| errMsg | string |  |


### ShowShareImageMenuOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 要分享的图片地址，必须为本地路径或临时路径 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| entrancePath | string |  |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| needShowEntrance | string |  |
| style | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### ShowShareMenuOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| menus | string[] |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |
| withShareTicket | bool? | 是否使用带 shareTicket 的转发 |


### ShowToastOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| title | string | 提示的内容 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| duration | double? | 提示的延迟时间 |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| icon | string |  |
| image | string |  |
| mask | bool? | 是否显示透明蒙层，防止触摸穿透 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StartAccelerometerOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| interval | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StartAdvertisingObject

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| advertiseRequest | AdvertiseReqObj | 广播自定义参数 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| powerLevel | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StartBeaconDiscoveryOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| uuids | string[] | Beacon 设备广播的 UUID 列表 |
| complete | Action\<BeaconError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BeaconError\> | 接口调用失败的回调函数 |
| ignoreBluetoothAvailable | bool? | 是否校验蓝牙开关，仅在 iOS 下有效。iOS 11 起，控制面板里关掉蓝牙，还是能继续使用 Beacon 服务。 |
| success | Action\<BeaconError\> | 接口调用成功的回调函数 |


### StartBluetoothDevicesDiscoveryOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| allowDuplicatesKey | bool? | 是否允许重复上报同一设备。如果允许重复上报，则 tj.onBlueToothDeviceFound 方法会多次上报同一设备，但是 RSSI 值会有不同。 |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| interval | double? | 上报设备的间隔，单位 ms。0 表示找到新设备立即上报，其他数值根据传入的间隔上报。 |
| powerLevel | string |  |
| services | string[] | 要搜索的蓝牙设备主服务的 UUID 列表（支持 16/32/128 位 UUID）。某些蓝牙设备会广播自己的主 service 的 UUID。如果设置此参数，则只搜索广播包有对应 UUID 的主服务的蓝牙设备。建议通过该参数过滤掉周边不需要处理的其他蓝牙设备。 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |


### StartCompassOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StartDeviceMotionListeningOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| interval | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StartGameLiveOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| query | string | 自定义query |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StartGyroscopeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| interval | string |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StatOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 文件/目录路径 (本地路径) |
| recursive | bool? |  |


### Stats

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| lastAccessedTime | long | 文件最近一次被存取或被执行的时间，UNIX 时间戳，对应 POSIX stat.st_atime |
| lastModifiedTime | long | 文件最后一次被修改的时间，UNIX 时间戳，对应 POSIX stat.st_mtime |
| mode | int | 文件的类型和存取的权限，对应 POSIX stat.st_mode |
| size | int | 文件大小，单位：B，对应 POSIX stat.st_size |


### StatSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| stats | Stats |  |
| errMsg | string |  |


### StopAccelerometerOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StopAdvertisingOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StopBeaconDiscoveryOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BeaconError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BeaconError\> | 接口调用失败的回调函数 |
| success | Action\<BeaconError\> | 接口调用成功的回调函数 |


### StopBluetoothDevicesDiscoveryOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |


### StopCompassOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StopDeviceMotionListeningOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StopFaceDetectOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### StopGyroscopeOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### Style

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| left | int |  |
| top | int |  |
| width | int |  |
| height | int |  |


### SubscriptionsSetting

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| mainSwitch | bool | 订阅消息总开关，true为开启，false为关闭 |
| itemSettings | Dictionary\<string, string\> |  |


### SystemInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| SDKVersion | string |  |
| albumAuthorized | bool |  |
| benchmarkLevel | double |  |
| bluetoothEnabled | bool |  |
| brand | string |  |
| cameraAuthorized | bool |  |
| deviceOrientation | string |  |
| enableDebug | bool |  |
| fontSizeSetting | double |  |
| host | SystemInfoHost |  |
| language | string | 微信设置的语言 |
| locationAuthorized | bool |  |
| locationEnabled | bool |  |
| locationReducedAccuracy | bool | `true` 表示模糊定位，`false` 表示精确定位，仅 iOS 支持 |
| microphoneAuthorized | bool |  |
| model | string | 设备型号。新机型刚推出一段时间会显示unknown，微信会尽快进行适配。 |
| notificationAlertAuthorized | bool |  |
| notificationAuthorized | bool |  |
| notificationBadgeAuthorized | bool |  |
| notificationSoundAuthorized | bool |  |
| phoneCalendarAuthorized | bool |  |
| pixelRatio | double | 设备像素比 |
| platform | string |  |
| safeArea | SafeArea |  |
| screenHeight | double |  |
| screenWidth | double |  |
| statusBarHeight | double |  |
| system | string | 操作系统及版本 |
| version | string | 微信版本号 |
| wifiEnabled | bool |  |
| windowHeight | double | 可使用窗口高度，单位px |
| windowWidth | double | 可使用窗口宽度，单位px |
| theme | string |  |


### SystemInfoHost

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string | 宿主 app 对应的 appId |


### SystemSetting

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bluetoothEnabled | bool | 蓝牙的系统开关 |
| deviceOrientation | string |  |
| locationEnabled | bool | 地理位置的系统开关 |
| wifiEnabled | bool | Wi-Fi 的系统开关 |


### TCPSocketBindWifiOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| BSSID | string | 当前 wifi 网络的 BSSID ，可通过 tj.getConnectedWifi 获取 |


### TCPSocketConnectOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| address | string | 套接字要连接的地址 |
| port | double | 套接字要连接的端口 |
| timeout | double? | 套接字要连接的超时时间，默认为 2s |


### TCPSocketOnMessageListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| localInfo | LocalInfo | 接收端地址信息 |
| message | byte[] | 收到的消息 |
| remoteInfo | RemoteInfo | 发送端地址信息 |


### TemplateInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| parameterList | TemplateInfoItem[] |  |


### TemplateInfoItem

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| name | string |  |
| value | string |  |


### M233AccountInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| miniProgram | M233AccountInfoMiniProgram |  |
| miniProgramRaw | string |  |
| plugin | M233AccountInfoPlugin |  |
| pluginRaw | string |  |


### M233AccountInfoMiniProgram

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string |  |
| envVersion | string |  |


### M233AccountInfoPlugin

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| appId | string |  |
| version | string |  |


### M233AdBaseStyle

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| realHeight | int |  |
| realWidth | int |  |


### M233ADErrorResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | int |  |


### M233ADLoadResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| rewardValue | int |  |
| shareValue | int |  |


### M233ADResizeResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| width | int |  |
| height | int |  |


### M233BannerAd

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| style | M233AdBaseStyle |  |
| onResizeAction | Action\<M233ADResizeResponse\> |  |


### M233BaseActionOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| success | Action\<T\> |  |
| fail | Action\<T\> |  |
| complete | Action\<T\> |  |
| success | Action\<S\> |  |
| fail | Action\<C\> |  |
| complete | Action\<C\> |  |
| success | Action\<S\> |  |
| fail | Action\<F\> |  |
| complete | Action\<C\> |  |


### M233BaseResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | string |  |
| errMsg | string |  |


### M233ChatOnCallback

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| eventType | string |  |
| result | string |  |


### M233ChatOnCallbackRes

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| rawData | string |  |
| interactID | string |  |
| content | string |  |
| buttonText | string |  |
| modalTitle | string |  |
| modalContent | string |  |
| currentPlayerNumber | int? |  |
| totalPlayerNumber | int? |  |


### M233ChatOptions

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| x | int? | 显示的横坐标，屏幕物理坐标 |
| y | int? | 显示的纵坐标，屏幕物理坐标 |
| logoUrl | string | 自定义入口 icon cdn 地址 |


### M233CloudCallFunctionResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | string | 后端返回的经过json序列化后的数据 |
| requestID | string |  |


### M233CreateBannerAdParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| adUnitId | string |  |
| adIntervals | int |  |
| style | Style |  |
| styleRaw | string |  |


### M233CreateCustomAdParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| adUnitId | string |  |
| adIntervals | int |  |
| style | CustomStyle |  |
| styleRaw | string |  |


### M233CreateGameClubButtonParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| type | GameClubButtonType | 必填，按钮类型 |
| text | string | 按钮上的文本，仅当 type 为 text 时有效 |
| image | string | 按钮的背景图片，仅当 type 为 image 时有效 |
| style | GameClubButtonStyle | 必填，按钮的样式 |
| styleRaw | string |  |
| icon | GameClubButtonIcon | 必填，游戏圈按钮的图标，仅当 object.type 参数为 image 时有效。 |
| hasRedDot | bool? | 需要基础库： `2.30.3` 当传递了openlink值时，此字段生效，决定创建的按钮是否需要拥有红点，默认为true |
| openlink | string | 需要基础库： `2.30.3` 设置后可以跳到对应的活动页面，具体进入mp设置-游戏设置-开始管理-游戏圈管理-由帖子的"游戏内跳转ID"生成 |

- GameClubButtonType 枚举类型的取值
  - text:可以设置背景色和文本的按钮
  - image: 只能设置背景贴图的按钮，背景贴图会直接拉伸到按钮的宽高
- GameClubButtonIcon 枚举类型的取值
  - green
  - white
  - dark
  - light

### M233CreateInterstitialAdParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| adUnitId | string |  |


### M233CreateRewardedVideoAdParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| adUnitId | string |  |
| multiton | bool |  |


### M233CreateVideoParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| src | string | 视频的资源地址 |
| poster | string | 视频的封面 |
| initialTime | int | 视频的初始播放位置，单位为 s 秒 |
| live | bool | 视频是否为直播 |
| autoplay | bool | 视频是否自动播放 |
| loop | bool | 视频是否是否循环播放 |
| muted | bool | 视频是否禁音播放 |
| obeyMuteSwitch | bool | 视频是否遵循系统静音开关设置（仅iOS） |
| enablePlayGesture | bool | 是否开启双击播放的手势 |
| underGameView | bool | 视频是否显示在游戏画布之下 |


### M233CustomAd

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| style | M233AdCustomStyle |  |
| onCloseAction | Action |  |
| onHideAction | Action |  |


### M233Env

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| USER_DATA_PATH | string |         /// Gets 微信提供了一个用户文件目录给开发者，开发者对这个目录有完全自由的读写权限。通过 M233.env.USER_DATA_PATH 可以获取到这个目录的路径。
 |


### M233GameClubButtonStyle

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| styleObj | GameClubButtonStyle |  |


### M233GetFontCallback

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bufferPtr | uint | 如果返回二进制，则数据在这个字段 |
| byteLength | int | 如果返回的是字符串，则数据在这个字段 |


### M233InnerAudioResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| result | string |  |


### M233InterstitialAd

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| onCloseAction | Action |  |


### M233JSCallback

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | string |  |
| type | string |  |
| res | string |  |


### M233JSTypeCallback

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| callbackId | string |  |
| type | string |  |
| res | string |  |
| method | string |  |


### M233ReadFileResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| binData | byte[] | 如果返回二进制，则数据在这个字段 |
| arrayBufferLength | int? |  |
| stringData | string | 如果返回的是字符串，则数据在这个字段 |


### M233RewardedVideoAd

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| onCloseAction | Action\<M233RewardedVideoAdOnCloseResponse\> |  |


### M233RewardedVideoAdOnCloseResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| isEnded | bool | 视频是否是在用户完整观看的情况下被关闭的,详见 https://developers.weixin.qq.com/minigame/dev/api/ad/RewardedVideoAd.onClose.html |


### M233RewardedVideoAdReportShareBehaviorResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| success | string |  |
| message | string |  |


### M233SafeArea

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| left | int |  |
| right | int |  |
| top | int |  |
| bottom | int |  |
| width | int |  |
| height | int |  |


### M233ShareAppMessageParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| title | string |  |
| imageUrl | string |  |
| query | string |  |
| imageUrlId | string |  |
| toCurrentGroup | bool |  |
| path | string |  |


### M233Stat

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string |  文件的路径 |
| stats | M233StatInfo |  |


### M233StatInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| mode | int |  文件的类型和存取的权限，对应 POSIX stat.st_mode |
| size | int | 文件大小，单位：B，对应 POSIX stat.st_size |
| lastAccessedTime | long | 文件最近一次被存取或被执行的时间，UNIX 时间戳，对应 POSIX stat.st_atime |
| lastModifiedTime | long | 文件最后一次被修改的时间，UNIX 时间戳，对应 POSIX stat.st_mtime |


### M233StatOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| path | string | 文件/目录路径 (本地路径) |


### M233StatResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| stats | List\<M233Stat\> |  |
| one_stat | M233StatInfo |  |


### M233TextResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | int |  |


### M233ToTempFilePathParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<M233TextResponse\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<M233TextResponse\> | 接口调用失败的回调函数 |
| success | Action\<ToTempFilePathParamSuccessCallbackResult\> | 接口调用成功的回调函数 |


### M233ToTempFilePathSyncParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| x | int |  |
| y | int |  |
| width | int |  |
| height | int |  |
| destWidth | int |  |
| destHeight | int |  |


### M233UserInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| nickName | string | 详见 https://developers.weixin.qq.com/minigame/dev/api/open-api/user-info/UserInfo.html |
| avatarUrl | string |  |
| country | string |  |
| province | string |  |
| city | string |  |
| language | string |  |
| gender | int |  |


### M233UserInfoResponse

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errCode | int |  |
| signature | string |  |
| encryptedData | string |  |
| iv | string |  |
| cloudID | string |  |
| userInfo | M233UserInfo |  |
| userInfoRaw | string |  |


### M233VideoCallback

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| position | float | 当前的播放位置，单位为秒 |
| duration | float | 视频的总时长，单位为秒 |
| buffered | int | 当前的缓冲进度，缓冲进度区间为 (0~100]，100表示缓冲完成 |


### M233VideoProgress

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| duration | float | 视频的总时长，单位为秒 |
| buffered | int | 当前的缓冲进度，缓冲进度区间为 (0~100]，100表示缓冲完成 |


### M233VideoTimeUpdate

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| position | float | 当前的播放位置，单位为秒 |
| duration | float | 视频的总时长，单位为秒 |


### ToTempFilePathParamSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| tempFilePath | string | canvas 生成的临时文件路径 (本地路径) |


### Touch

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| clientX | float | 触点相对于可见视区左边沿的 X 坐标。 |
| clientY | float | 触点相对于可见视区上边沿的 Y 坐标。 |
| force | double | 手指挤压触摸平面的压力大小, 从0.0(没有压力)到1.0(最大压力)的浮点数（仅在支持 force touch 的设备返回） |
| identifier | int | Touch 对象的唯一标识符，只读属性。一次触摸动作(我们值的是手指的触摸)在平面上移动的整个过程中, 该标识符不变。可以根据它来判断跟踪的是否是同一次触摸过程。 |
| pageX | float | 触点相对于页面左边沿的 X 坐标。 |
| pageY | float | 触点相对于页面上边沿的 Y 坐标。 |


### TouchEvent

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| touches | Touch[] | 当前所有触摸点的列表 |
| changedTouches | Touch[] | 触发此次事件的触摸点列表,可以通过这个知道触发当前通知的事件的位置 |
| timeStamp | long | 事件触发时的时间戳 |


### TruncateOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要截断的文件路径 (本地路径) |
| length | double? | 截断位置，默认0。如果 length 小于文件长度（字节），则只有前面 length 个字节会保留在文件中，其余内容会被删除；如果 length 大于文件长度，则会对其进行扩展，并且扩展部分将填充空字节（'\0'） |


### TruncateSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要截断的文件路径 (本地路径) |
| length | double? | 截断位置，默认0。如果 length 小于文件长度（字节），则只有前面 length 个字节会保留在文件中，其余内容会被删除；如果 length 大于文件长度，则会对其进行扩展，并且扩展部分将填充空字节（'\0'） |


### UDPSocketBindParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| port | int? |  |


### UDPSocketConnectOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| address | string | 要发消息的地址 |
| port | int | 要发送消息的端口号 |


### UDPSocketOnMessageListenerResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| localInfo | LocalInfo | 接收端地址信息，2.18.0 起支持 |
| message | byte[] | 收到的消息。消息长度需要小于4096。 |
| remoteInfo | RemoteInfo | 发送端地址信息 |


### UDPSocketSendOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| address | string |  |
| message | object | 要发送的数据 |
| port | int | 要发送消息的端口号 |
| length | double? | 发送数据的长度，仅当 message 为 ArrayBuffer 类型时有效 |
| offset | double? | 发送数据的偏移量，仅当 message 为 ArrayBuffer 类型时有效 |
| setBroadcast | bool? | 向指定地址发消息时，是否要开启广播，基础库 2.24.0 开始支持 |


### UDPSocketSendParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| address | string |  |
| port | int | 要发送消息的端口号 |
| length | double? | 发送数据的长度，仅当 message 为 ArrayBuffer 类型时有效 |
| offset | double? | 发送数据的偏移量，仅当 message 为 ArrayBuffer 类型时有效 |
| setBroadcast | bool? | 向指定地址发消息时，是否要开启广播，基础库 2.24.0 开始支持 |


### UnlinkOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要删除的文件路径 (本地路径) |


### UnlinkParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string |  |


### UnzipOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| targetPath | string | 目标目录路径, 支持本地路径 |
| zipFilePath | string | 源文件路径，支持本地路径, 只可以是 zip 压缩文件 |


### UpdatableMessageFrontEndParameter

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| name | string | 参数名 |
| value | string | 参数值 |


### UpdatableMessageFrontEndTemplateInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| parameterList | UpdatableMessageFrontEndParameter[] | 参数列表 |


### UpdateKeyboardOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| value | string | 键盘输入框的当前值 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### UpdateShareMenuOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| activityId | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| isPrivateMessage | bool? |  |
| isUpdatableMessage | bool? |  |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |
| templateInfo | UpdatableMessageFrontEndTemplateInfo |  |
| toDoActivityId | string |  |
| withShareTicket | bool? | 是否使用带 shareTicket 的转发 |


### UpdateVoIPChatMuteConfigOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| muteConfig | MuteConfig | 静音设置 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### UpdateMinihostAppOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### UploadFileOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要上传文件资源的路径 (本地路径) |
| name | string | 文件对应的 key，开发者在服务端可以通过这个 key 获取文件的二进制内容 |
| url | string | 开发者服务器地址 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| formData | Dictionary\<string, string\> | HTTP 请求中其他额外的 form data |
| header | Dictionary\<string, string\> | HTTP 请求 Header，Header 中不能设置 Referer |
| success | Action\<UploadFileSuccessCallbackResult\> | 接口调用成功的回调函数 |
| timeout | double? |  |


### UploadFileSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | string | 开发者服务器返回的数据 |
| statusCode | double | 开发者服务器返回的 HTTP 状态码 |
| errMsg | string |  |


### UploadTaskOnProgressUpdateCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| progress | double | 上传进度百分比 |
| totalBytesExpectedToSend | double | 预期需要上传的数据总长度，单位 Bytes |
| totalBytesSent | double | 已经上传的数据长度，单位 Bytes |


### UserInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| avatarUrl | string | 用户头像图片的 URL。URL 最后一个数值代表正方形头像大小（有 0、46、64、96、132 数值可选，0 代表 640x640 的正方形头像，46 表示 46x46 的正方形头像，剩余数值以此类推。默认132），用户没有头像时该项为空。若用户更换头像，原有头像 URL 将失效。 |
| city | string | 用户所在城市。不再返回，参考 相关公告 |
| country | string | 用户所在国家。不再返回，参考 相关公告 |
| gender | double |  |
| language | string |  |
| nickName | string | 用户昵称 |
| province | string | 用户所在省份。不再返回，参考 相关公告 |


### VibrateLongOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### VibrateShortFailCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| errMsg | string |  |


### VibrateShortOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| type | string |  |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<VibrateShortFailCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### VideoDecoderStartOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| source | string | 需要解码的视频源文件。基础库 2.13.0 以下的版本只支持本地路径。 2.13.0 开始支持 http:// 和 https:// 协议的远程路径。 |
| abortAudio | bool? |  |
| abortVideo | bool? |  |
| mode | double? | 解码模式。0：按 pts 解码；1：以最快速度解码 |


### WindowInfo

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| pixelRatio | double | 设备像素比 |
| safeArea | SafeArea | 在竖屏正方向下的安全区域。部分机型没有安全区域概念，也不会返回 safeArea 字段，开发者需自行兼容。 |
| screenHeight | double | 屏幕高度，单位px |
| screenTop | double | 窗口上边缘的y值 |
| screenWidth | double | 屏幕宽度，单位px |
| statusBarHeight | double | 状态栏的高度，单位px |
| windowHeight | double | 可使用窗口高度，单位px |
| windowWidth | double | 可使用窗口宽度，单位px |


### WriteBLECharacteristicValueOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristicId | string | 蓝牙特征的 UUID |
| deviceId | string | 蓝牙设备 id |
| serviceId | string | 蓝牙特征对应服务的 UUID |
| value | byte[] | 蓝牙设备特征对应的二进制值 |
| arrayBufferLength | int? |  |
| complete | Action\<BluetoothError\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<BluetoothError\> | 接口调用失败的回调函数 |
| success | Action\<BluetoothError\> | 接口调用成功的回调函数 |
| writeType | string |  |


### WriteCharacteristicValueObject

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| characteristicId | string | 蓝牙特征的 UUID |
| needNotify | bool | 是否需要通知主机 value 已更新 |
| serviceId | string | 蓝牙特征对应服务的 UUID |
| value | byte[] | characteristic 对应的二进制值 |
| arrayBufferLength | int? |  |
| callbackId | double? | 可选，处理回包时使用 |
| complete | Action\<GeneralCallbackResult\> | 接口调用结束的回调函数（调用成功、失败都会执行） |
| fail | Action\<GeneralCallbackResult\> | 接口调用失败的回调函数 |
| success | Action\<GeneralCallbackResult\> | 接口调用成功的回调函数 |


### WriteFileParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要写入的文件路径 (本地路径) |
| data | byte[] | 要写入的二进制数据 |


### WriteFileStringParam

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| filePath | string | 要写入的文件路径 (本地路径) |
| data | string | 要写入的二进制数据 |


### WriteOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | byte[] | 写入的内容，类型为 String 或 ArrayBuffer |
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| encoding | string |  |
| length | double? | 只在 data 类型是 ArrayBuffer 时有效，指定要写入的字节数，默认为 arrayBuffer 从0开始偏移 offset 个字节后剩余的字节数 |
| offset | double? | 只在 data 类型是 ArrayBuffer 时有效，决定 arrayBuffe 中要被写入的部位，即 arrayBuffer 中的索引，默认0 |
| position | double? | 指定文件开头的偏移量，即数据要被写入的位置。当 position 不传或者传入非 Number 类型的值时，数据会被写入当前指针所在位置。 |


### WriteResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bytesWritten | double | 实际被写入到文件中的字节数（注意，被写入的字节数不一定与被写入的字符串字符数相同） |


### WriteStringOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | string | 写入的内容，类型为 String 或 ArrayBuffer |
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| encoding | string |  |
| length | double? | 只在 data 类型是 ArrayBuffer 时有效，指定要写入的字节数，默认为 arrayBuffer 从0开始偏移 offset 个字节后剩余的字节数 |
| offset | double? | 只在 data 类型是 ArrayBuffer 时有效，决定 arrayBuffe 中要被写入的部位，即 arrayBuffer 中的索引，默认0 |
| position | double? | 指定文件开头的偏移量，即数据要被写入的位置。当 position 不传或者传入非 Number 类型的值时，数据会被写入当前指针所在位置。 |


### WriteSuccessCallbackResult

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| bytesWritten | double | 实际被写入到文件中的字节数（注意，被写入的字节数不一定与被写入的字符串字符数相同） |
| errMsg | string |  |


### WriteSyncOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | byte[] | 写入的内容，类型为 String 或 ArrayBuffer |
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| encoding | string |  |
| length | double? | 只在 data 类型是 ArrayBuffer 时有效，指定要写入的字节数，默认为 arrayBuffer 从0开始偏移 offset 个字节后剩余的字节数 |
| offset | double? | 只在 data 类型是 ArrayBuffer 时有效，决定 arrayBuffe 中要被写入的部位，即 arrayBuffer 中的索引，默认0 |
| position | double? | 指定文件开头的偏移量，即数据要被写入的位置。当 position 不传或者传入非 Number 类型的值时，数据会被写入当前指针所在位置。 |


### WriteSyncStringOption

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | string | 写入的内容，类型为 String 或 ArrayBuffer |
| fd | string | 文件描述符。fd 通过 FileSystemManager.open 或 FileSystemManager.openSync 接口获得 |
| encoding | string |  |
| length | double? | 只在 data 类型是 ArrayBuffer 时有效，指定要写入的字节数，默认为 arrayBuffer 从0开始偏移 offset 个字节后剩余的字节数 |
| offset | double? | 只在 data 类型是 ArrayBuffer 时有效，决定 arrayBuffe 中要被写入的部位，即 arrayBuffer 中的索引，默认0 |
| position | double? | 指定文件开头的偏移量，即数据要被写入的位置。当 position 不传或者传入非 Number 类型的值时，数据会被写入当前指针所在位置。 |


### ZipFileItem

| 属性          | 类型     | 说明                     |
|---------------|----------|--------------------------|
| data | string | 文件内容 |
| errMsg | string | 错误信息 |

