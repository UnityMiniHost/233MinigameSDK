
import moduleHelper from './module-helper';
import { uid, formatResponse, formatJsonStr, onEventCallback, offEventCallback, getListObject, stringifyRes } from './utils';
let OnAccelerometerChangeList;
let OnAudioInterruptionBeginList;
let OnAudioInterruptionEndList;
let OnBLEConnectionStateChangeList;
let OnBLEMTUChangeList;
let OnBLEPeripheralConnectionStateChangedList;
let OnBeaconServiceChangeList;
let OnBeaconUpdateList;
let OnBluetoothAdapterStateChangeList;
let OnBluetoothDeviceFoundList;
let OnCompassChangeList;
let OnDeviceMotionChangeList;
let OnDeviceOrientationChangeList;
let OnErrorList;
let OnHideList;
let OnInteractiveStorageModifiedList;
let OnKeyDownList;
let OnKeyUpList;
let OnKeyboardCompleteList;
let OnKeyboardConfirmList;
let OnKeyboardHeightChangeList;
let OnKeyboardInputList;
let OnMemoryWarningList;
let OnMouseDownList;
let OnMouseMoveList;
let OnMouseUpList;
let OnNetworkStatusChangeList;
let OnNetworkWeakChangeList;
let OnScreenRecordingStateChangedList;
let OnShowList;
let OnUnhandledRejectionList;
let OnUserCaptureScreenList;
let OnVoIPChatInterruptedList;
let OnVoIPChatMembersChangedList;
let OnVoIPChatSpeakersChangedList;
let OnVoIPChatStateChangedList;
let OnWheelList;
let OnWindowResizeList;
let tjOnAddToFavoritesResolveConf;
let tjOnCopyUrlResolveConf;
let tjOnHandoffResolveConf;
let tjOnShareTimelineResolveConf;
let tjOnGameLiveStateChangeResolveConf;
const DownloadTaskList = {};
const FeedbackButtonList = {};
const LogManagerList = {};
const RealtimeLogManagerList = {};
const UpdateManagerList = {};
const VideoDecoderList = {};
const tjDownloadTaskHeadersReceivedList = {};
const tjDownloadTaskProgressUpdateList = {};
const tjFeedbackButtonTapList = {};
const tjVideoDecoderList = {};
const getDownloadTaskObject = getListObject(DownloadTaskList, 'DownloadTask');
const getFeedbackButtonObject = getListObject(FeedbackButtonList, 'FeedbackButton');
const getLogManagerObject = getListObject(LogManagerList, 'LogManager');
const getRealtimeLogManagerObject = getListObject(RealtimeLogManagerList, 'RealtimeLogManager');
const getUpdateManagerObject = getListObject(UpdateManagerList, 'UpdateManager');
const getVideoDecoderObject = getListObject(VideoDecoderList, 'VideoDecoder');
export default {
    M233_RequestPayment(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestPayment({
            ...config,
            success(res) {
                formatResponse('RequestPaymentSuccessCallbackResult', res);
                moduleHelper.send('RequestPaymentCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('RequestPaymentFailCallbackResult', res);
                moduleHelper.send('RequestPaymentCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('RequestPaymentSuccessCallbackResult', res);
                moduleHelper.send('RequestPaymentCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_AddCard(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.addCard({
            ...config,
            success(res) {
                formatResponse('AddCardSuccessCallbackResult', res);
                moduleHelper.send('AddCardCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AddCardCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AddCardCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_AuthPrivateMessage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.authPrivateMessage({
            ...config,
            success(res) {
                formatResponse('AuthPrivateMessageSuccessCallbackResult', res);
                moduleHelper.send('AuthPrivateMessageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AuthPrivateMessageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AuthPrivateMessageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_Authorize(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.authorize({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AuthorizeCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AuthorizeCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('AuthorizeCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CheckIsAddedToMyMiniProgram(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.checkIsAddedToMyMiniProgram({
            ...config,
            success(res) {
                formatResponse('CheckIsAddedToMyMiniProgramSuccessCallbackResult', res);
                moduleHelper.send('CheckIsAddedToMyMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckIsAddedToMyMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckIsAddedToMyMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CheckSession(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.checkSession({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckSessionCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckSessionCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckSessionCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ChooseImage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.chooseImage({
            ...config,
            success(res) {
                formatResponse('ChooseImageSuccessCallbackResult', res);
                moduleHelper.send('ChooseImageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ChooseImageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ChooseImageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ChooseMedia(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.chooseMedia({
            ...config,
            success(res) {
                formatResponse('ChooseMediaSuccessCallbackResult', res);
                moduleHelper.send('ChooseMediaCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ChooseMediaCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ChooseMediaCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ChooseMessageFile(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.chooseMessageFile({
            ...config,
            success(res) {
                formatResponse('ChooseMessageFileSuccessCallbackResult', res);
                moduleHelper.send('ChooseMessageFileCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ChooseMessageFileCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ChooseMessageFileCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CloseBLEConnection(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.closeBLEConnection({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CloseBLEConnectionCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CloseBLEConnectionCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CloseBLEConnectionCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CloseBluetoothAdapter(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.closeBluetoothAdapter({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CloseBluetoothAdapterCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CloseBluetoothAdapterCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CloseBluetoothAdapterCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CompressImage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.compressImage({
            ...config,
            success(res) {
                formatResponse('CompressImageSuccessCallbackResult', res);
                moduleHelper.send('CompressImageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CompressImageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CompressImageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CreateBLEConnection(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.createBLEConnection({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CreateBLEConnectionCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CreateBLEConnectionCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('CreateBLEConnectionCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CreateBLEPeripheralServer(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.createBLEPeripheralServer({
            ...config,
            success(res) {
                formatResponse('CreateBLEPeripheralServerSuccessCallbackResult', res);
                moduleHelper.send('CreateBLEPeripheralServerCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CreateBLEPeripheralServerCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CreateBLEPeripheralServerCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ExitMiniProgram(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.exitMiniProgram({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ExitMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ExitMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ExitMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ExitVoIPChat(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.exitVoIPChat({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ExitVoIPChatCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ExitVoIPChatCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ExitVoIPChatCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_FaceDetect(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.faceDetect({
            ...config,
            success(res) {
                formatResponse('FaceDetectSuccessCallbackResult', res);
                moduleHelper.send('FaceDetectCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('FaceDetectCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('FaceDetectCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetAvailableAudioSources(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getAvailableAudioSources({
            ...config,
            success(res) {
                formatResponse('GetAvailableAudioSourcesSuccessCallbackResult', res);
                moduleHelper.send('GetAvailableAudioSourcesCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetAvailableAudioSourcesCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetAvailableAudioSourcesCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBLEDeviceCharacteristics(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBLEDeviceCharacteristics({
            ...config,
            success(res) {
                formatResponse('GetBLEDeviceCharacteristicsSuccessCallbackResult', res);
                moduleHelper.send('GetBLEDeviceCharacteristicsCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBLEDeviceCharacteristicsCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBLEDeviceCharacteristicsCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBLEDeviceRSSI(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBLEDeviceRSSI({
            ...config,
            success(res) {
                formatResponse('GetBLEDeviceRSSISuccessCallbackResult', res);
                moduleHelper.send('GetBLEDeviceRSSICallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBLEDeviceRSSICallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBLEDeviceRSSICallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBLEDeviceServices(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBLEDeviceServices({
            ...config,
            success(res) {
                formatResponse('GetBLEDeviceServicesSuccessCallbackResult', res);
                moduleHelper.send('GetBLEDeviceServicesCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBLEDeviceServicesCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBLEDeviceServicesCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBLEMTU(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBLEMTU({
            ...config,
            success(res) {
                formatResponse('GetBLEMTUSuccessCallbackResult', res);
                moduleHelper.send('GetBLEMTUCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBLEMTUCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBLEMTUCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBackgroundFetchData(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBackgroundFetchData({
            ...config,
            success(res) {
                formatResponse('GetBackgroundFetchDataSuccessCallbackResult', res);
                moduleHelper.send('GetBackgroundFetchDataCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBackgroundFetchDataCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBackgroundFetchDataCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBackgroundFetchToken(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBackgroundFetchToken({
            ...config,
            success(res) {
                formatResponse('GetBackgroundFetchTokenSuccessCallbackResult', res);
                moduleHelper.send('GetBackgroundFetchTokenCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBackgroundFetchTokenCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBackgroundFetchTokenCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBatteryInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBatteryInfo({
            ...config,
            success(res) {
                formatResponse('GetBatteryInfoSuccessCallbackResult', res);
                moduleHelper.send('GetBatteryInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBatteryInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetBatteryInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBeacons(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBeacons({
            ...config,
            success(res) {
                formatResponse('GetBeaconsSuccessCallbackResult', res);
                moduleHelper.send('GetBeaconsCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('GetBeaconsCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('GetBeaconsCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBluetoothAdapterState(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBluetoothAdapterState({
            ...config,
            success(res) {
                formatResponse('GetBluetoothAdapterStateSuccessCallbackResult', res);
                moduleHelper.send('GetBluetoothAdapterStateCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBluetoothAdapterStateCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBluetoothAdapterStateCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetBluetoothDevices(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getBluetoothDevices({
            ...config,
            success(res) {
                formatResponse('GetBluetoothDevicesSuccessCallbackResult', res);
                moduleHelper.send('GetBluetoothDevicesCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBluetoothDevicesCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetBluetoothDevicesCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetChannelsLiveInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getChannelsLiveInfo({
            ...config,
            success(res) {
                formatResponse('GetChannelsLiveInfoSuccessCallbackResult', res);
                moduleHelper.send('GetChannelsLiveInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetChannelsLiveInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetChannelsLiveInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetChannelsLiveNoticeInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getChannelsLiveNoticeInfo({
            ...config,
            success(res) {
                formatResponse('GetChannelsLiveNoticeInfoSuccessCallbackResult', res);
                moduleHelper.send('GetChannelsLiveNoticeInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetChannelsLiveNoticeInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetChannelsLiveNoticeInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetClipboardData(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getClipboardData({
            ...config,
            success(res) {
                formatResponse('GetClipboardDataSuccessCallbackOption', res);
                moduleHelper.send('GetClipboardDataCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetClipboardDataCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetClipboardDataCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetConnectedBluetoothDevices(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getConnectedBluetoothDevices({
            ...config,
            success(res) {
                formatResponse('GetConnectedBluetoothDevicesSuccessCallbackResult', res);
                moduleHelper.send('GetConnectedBluetoothDevicesCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetConnectedBluetoothDevicesCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('GetConnectedBluetoothDevicesCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetExtConfig(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getExtConfig({
            ...config,
            success(res) {
                formatResponse('GetExtConfigSuccessCallbackResult', res);
                moduleHelper.send('GetExtConfigCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetExtConfigCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetExtConfigCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetFuzzyLocation(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getFuzzyLocation({
            ...config,
            success(res) {
                formatResponse('GetFuzzyLocationSuccessCallbackResult', res);
                moduleHelper.send('GetFuzzyLocationCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetFuzzyLocationCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetFuzzyLocationCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetGameClubData(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getGameClubData({
            ...config,
            success(res) {
                formatResponse('GetGameClubDataSuccessCallbackResult', res);
                moduleHelper.send('GetGameClubDataCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetGameClubDataCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetGameClubDataCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetGroupEnterInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getGroupEnterInfo({
            ...config,
            success(res) {
                formatResponse('GetGroupEnterInfoSuccessCallbackResult', res);
                moduleHelper.send('GetGroupEnterInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetGroupEnterInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetGroupEnterInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetInferenceEnvInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getInferenceEnvInfo({
            ...config,
            success(res) {
                formatResponse('GetInferenceEnvInfoSuccessCallbackResult', res);
                moduleHelper.send('GetInferenceEnvInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetInferenceEnvInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetInferenceEnvInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetLocalIPAddress(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getLocalIPAddress({
            ...config,
            success(res) {
                formatResponse('GetLocalIPAddressSuccessCallbackResult', res);
                moduleHelper.send('GetLocalIPAddressCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetLocalIPAddressCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetLocalIPAddressCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetNetworkType(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getNetworkType({
            ...config,
            success(res) {
                formatResponse('GetNetworkTypeSuccessCallbackResult', res);
                moduleHelper.send('GetNetworkTypeCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetNetworkTypeCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetNetworkTypeCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetPrivacySetting(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getPrivacySetting({
            ...config,
            success(res) {
                formatResponse('GetPrivacySettingSuccessCallbackResult', res);
                moduleHelper.send('GetPrivacySettingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetPrivacySettingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetPrivacySettingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetScreenBrightness(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getScreenBrightness({
            ...config,
            success(res) {
                formatResponse('GetScreenBrightnessSuccessCallbackOption', res);
                moduleHelper.send('GetScreenBrightnessCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetScreenBrightnessCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetScreenBrightnessCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetScreenRecordingState(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getScreenRecordingState({
            ...config,
            success(res) {
                formatResponse('GetScreenRecordingStateSuccessCallbackResult', res);
                moduleHelper.send('GetScreenRecordingStateCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetScreenRecordingStateCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetScreenRecordingStateCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetSetting(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getSetting({
            ...config,
            success(res) {
                formatResponse('GetSettingSuccessCallbackResult', res);
                moduleHelper.send('GetSettingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetSettingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetSettingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetShareInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getShareInfo({
            ...config,
            success(res) {
                formatResponse('GetGroupEnterInfoSuccessCallbackResult', res);
                moduleHelper.send('GetShareInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetShareInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetShareInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetStorageInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getStorageInfo({
            ...config,
            success(res) {
                formatResponse('GetStorageInfoSuccessCallbackOption', res);
                moduleHelper.send('GetStorageInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetStorageInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetStorageInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetSystemInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getSystemInfo({
            ...config,
            success(res) {
                formatResponse('SystemInfo', res);
                moduleHelper.send('GetSystemInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetSystemInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetSystemInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetSystemInfoAsync(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getSystemInfoAsync({
            ...config,
            success(res) {
                formatResponse('SystemInfo', res);
                moduleHelper.send('GetSystemInfoAsyncCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetSystemInfoAsyncCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetSystemInfoAsyncCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetUserInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getUserInfo({
            ...config,
            success(res) {
                formatResponse('GetUserInfoSuccessCallbackResult', res);
                moduleHelper.send('GetUserInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetUserInteractiveStorage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getUserInteractiveStorage({
            ...config,
            success(res) {
                formatResponse('GetUserInteractiveStorageSuccessCallbackResult', res);
                moduleHelper.send('GetUserInteractiveStorageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GetUserInteractiveStorageFailCallbackResult', res);
                moduleHelper.send('GetUserInteractiveStorageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserInteractiveStorageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetWeRunData(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getWeRunData({
            ...config,
            success(res) {
                formatResponse('GetWeRunDataSuccessCallbackResult', res);
                moduleHelper.send('GetWeRunDataCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetWeRunDataCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetWeRunDataCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_HideKeyboard(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.hideKeyboard({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideKeyboardCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideKeyboardCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideKeyboardCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_HideLoading(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.hideLoading({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideLoadingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideLoadingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideLoadingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_HideShareMenu(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.hideShareMenu({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideShareMenuCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideShareMenuCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideShareMenuCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_HideToast(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.hideToast({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideToastCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideToastCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('HideToastCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_InitFaceDetect(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.initFaceDetect({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('InitFaceDetectCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('InitFaceDetectCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('InitFaceDetectCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_IsBluetoothDevicePaired(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.isBluetoothDevicePaired({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('IsBluetoothDevicePairedCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('IsBluetoothDevicePairedCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('IsBluetoothDevicePairedCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_JoinVoIPChat(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.joinVoIPChat({
            ...config,
            success(res) {
                formatResponse('JoinVoIPChatSuccessCallbackResult', res);
                moduleHelper.send('JoinVoIPChatCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('JoinVoIPChatError', res);
                moduleHelper.send('JoinVoIPChatCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('JoinVoIPChatError', res);
                moduleHelper.send('JoinVoIPChatCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_Login(conf, callbackId) {
        const config = formatJsonStr(conf);
        if (!config.timeout) {
            delete config.timeout;
        }
        tj.login({
            ...config,
            success(res) {
                formatResponse('LoginSuccessCallbackResult', res);
                moduleHelper.send('LoginCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('RequestFailCallbackErr', res);
                moduleHelper.send('LoginCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('LoginCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_MakeBluetoothPair(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.makeBluetoothPair({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('MakeBluetoothPairCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('MakeBluetoothPairCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('MakeBluetoothPairCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_NavigateToMiniProgram(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.navigateToMiniProgram({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('NavigateToMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('NavigateToMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('NavigateToMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_NotifyBLECharacteristicValueChange(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.notifyBLECharacteristicValueChange({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('NotifyBLECharacteristicValueChangeCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('NotifyBLECharacteristicValueChangeCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('NotifyBLECharacteristicValueChangeCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenAppAuthorizeSetting(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openAppAuthorizeSetting({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenAppAuthorizeSettingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenAppAuthorizeSettingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenAppAuthorizeSettingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenBluetoothAdapter(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openBluetoothAdapter({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('OpenBluetoothAdapterCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('OpenBluetoothAdapterCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('OpenBluetoothAdapterCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenCard(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openCard({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCardCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCardCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCardCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenChannelsActivity(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openChannelsActivity({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsActivityCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsActivityCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsActivityCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenChannelsEvent(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openChannelsEvent({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsEventCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsEventCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsEventCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenChannelsLive(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openChannelsLive({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsLiveCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsLiveCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsLiveCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenChannelsUserProfile(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openChannelsUserProfile({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsUserProfileCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsUserProfileCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsUserProfileCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenCustomerServiceChat(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openCustomerServiceChat({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCustomerServiceChatCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCustomerServiceChatCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCustomerServiceChatCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenCustomerServiceConversation(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openCustomerServiceConversation({
            ...config,
            success(res) {
                formatResponse('OpenCustomerServiceConversationSuccessCallbackResult', res);
                moduleHelper.send('OpenCustomerServiceConversationCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCustomerServiceConversationCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenCustomerServiceConversationCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenPrivacyContract(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openPrivacyContract({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenPrivacyContractCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenPrivacyContractCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenPrivacyContractCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenSetting(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openSetting({
            ...config,
            success(res) {
                formatResponse('OpenSettingSuccessCallbackResult', res);
                moduleHelper.send('OpenSettingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenSettingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenSettingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenSystemBluetoothSetting(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openSystemBluetoothSetting({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenSystemBluetoothSettingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenSystemBluetoothSettingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenSystemBluetoothSettingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_PreviewImage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.previewImage({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('PreviewImageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('PreviewImageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('PreviewImageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_PreviewMedia(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.previewMedia({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('PreviewMediaCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('PreviewMediaCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('PreviewMediaCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ReadBLECharacteristicValue(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.readBLECharacteristicValue({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('ReadBLECharacteristicValueCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('ReadBLECharacteristicValueCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('ReadBLECharacteristicValueCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RemoveStorage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.removeStorage({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RemoveStorageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RemoveStorageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RemoveStorageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RemoveUserCloudStorage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.removeUserCloudStorage({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RemoveUserCloudStorageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RemoveUserCloudStorageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RemoveUserCloudStorageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ReportScene(conf, callbackId) {
        const config = formatJsonStr(conf);
        if (GameGlobal.manager && GameGlobal.manager.setGameStage) {
            GameGlobal.manager.setGameStage(config.sceneId);
        }
        tj.reportScene({
            ...config,
            success(res) {
                formatResponse('ReportSceneSuccessCallbackResult', res);
                moduleHelper.send('ReportSceneCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('ReportSceneFailCallbackErr', res);
                moduleHelper.send('ReportSceneCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('ReportSceneError', res);
                moduleHelper.send('ReportSceneCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequestMidasFriendPayment(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestMidasFriendPayment({
            ...config,
            success(res) {
                formatResponse('RequestMidasFriendPaymentSuccessCallbackResult', res);
                moduleHelper.send('RequestMidasFriendPaymentCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('MidasFriendPaymentError', res);
                moduleHelper.send('RequestMidasFriendPaymentCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('MidasFriendPaymentError', res);
                moduleHelper.send('RequestMidasFriendPaymentCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequestMidasPayment(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestMidasPayment({
            ...config,
            success(res) {
                formatResponse('RequestMidasPaymentSuccessCallbackResult', res);
                moduleHelper.send('RequestMidasPaymentCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('RequestMidasPaymentFailCallbackErr', res);
                moduleHelper.send('RequestMidasPaymentCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('MidasPaymentError', res);
                moduleHelper.send('RequestMidasPaymentCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequestSubscribeMessage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestSubscribeMessage({
            ...config,
            success(res) {
                formatResponse('RequestSubscribeMessageSuccessCallbackResult', res);
                moduleHelper.send('RequestSubscribeMessageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('RequestSubscribeMessageFailCallbackResult', res);
                moduleHelper.send('RequestSubscribeMessageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequestSubscribeMessageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequestSubscribeSystemMessage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestSubscribeSystemMessage({
            ...config,
            success(res) {
                formatResponse('RequestSubscribeSystemMessageSuccessCallbackResult', res);
                moduleHelper.send('RequestSubscribeSystemMessageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('RequestSubscribeMessageFailCallbackResult', res);
                moduleHelper.send('RequestSubscribeSystemMessageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequestSubscribeSystemMessageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequirePrivacyAuthorize(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requirePrivacyAuthorize({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequirePrivacyAuthorizeCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequirePrivacyAuthorizeCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequirePrivacyAuthorizeCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RestartMiniProgram(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.restartMiniProgram({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RestartMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RestartMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RestartMiniProgramCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SaveFileToDisk(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.saveFileToDisk({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SaveFileToDiskCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SaveFileToDiskCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SaveFileToDiskCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SaveImageToPhotosAlbum(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.saveImageToPhotosAlbum({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SaveImageToPhotosAlbumCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SaveImageToPhotosAlbumCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SaveImageToPhotosAlbumCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ScanCode(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.scanCode({
            ...config,
            success(res) {
                formatResponse('ScanCodeSuccessCallbackResult', res);
                moduleHelper.send('ScanCodeCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ScanCodeCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ScanCodeCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetBLEMTU(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setBLEMTU({
            ...config,
            success(res) {
                formatResponse('SetBLEMTUSuccessCallbackResult', res);
                moduleHelper.send('SetBLEMTUCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('SetBLEMTUFailCallbackResult', res);
                moduleHelper.send('SetBLEMTUCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetBLEMTUCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetBackgroundFetchToken(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setBackgroundFetchToken({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetBackgroundFetchTokenCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetBackgroundFetchTokenCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetBackgroundFetchTokenCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetClipboardData(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setClipboardData({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetClipboardDataCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetClipboardDataCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetClipboardDataCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetDeviceOrientation(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setDeviceOrientation({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetDeviceOrientationCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetDeviceOrientationCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetDeviceOrientationCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetEnableDebug(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setEnableDebug({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetEnableDebugCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetEnableDebugCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetEnableDebugCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetInnerAudioOption(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setInnerAudioOption({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetInnerAudioOptionCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetInnerAudioOptionCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetInnerAudioOptionCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetKeepScreenOn(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setKeepScreenOn({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetKeepScreenOnCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetKeepScreenOnCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetKeepScreenOnCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetMenuStyle(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setMenuStyle({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetMenuStyleCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetMenuStyleCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetMenuStyleCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetScreenBrightness(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setScreenBrightness({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetScreenBrightnessCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetScreenBrightnessCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetScreenBrightnessCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetStatusBarStyle(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setStatusBarStyle({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetStatusBarStyleCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetStatusBarStyleCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetStatusBarStyleCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetUserCloudStorage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setUserCloudStorage({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetUserCloudStorageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetUserCloudStorageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetUserCloudStorageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_SetVisualEffectOnCapture(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.setVisualEffectOnCapture({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetVisualEffectOnCaptureCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetVisualEffectOnCaptureCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('SetVisualEffectOnCaptureCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowActionSheet(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showActionSheet({
            ...config,
            success(res) {
                formatResponse('ShowActionSheetSuccessCallbackResult', res);
                moduleHelper.send('ShowActionSheetCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowActionSheetCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowActionSheetCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowKeyboard(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showKeyboard({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowKeyboardCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowKeyboardCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowKeyboardCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowLoading(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showLoading({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowLoadingCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowLoadingCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowLoadingCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowModal(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showModal({
            ...config,
            success(res) {
                formatResponse('ShowModalSuccessCallbackResult', res);
                moduleHelper.send('ShowModalCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowModalCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowModalCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowShareImageMenu(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showShareImageMenu({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowShareImageMenuCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowShareImageMenuCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowShareImageMenuCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowShareMenu(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showShareMenu({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowShareMenuCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowShareMenuCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowShareMenuCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ShowToast(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.showToast({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowToastCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowToastCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('ShowToastCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StartAccelerometer(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.startAccelerometer({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartAccelerometerCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartAccelerometerCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartAccelerometerCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StartBeaconDiscovery(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.startBeaconDiscovery({
            ...config,
            success(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('StartBeaconDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('StartBeaconDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('StartBeaconDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StartBluetoothDevicesDiscovery(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.startBluetoothDevicesDiscovery({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('StartBluetoothDevicesDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('StartBluetoothDevicesDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('StartBluetoothDevicesDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StartCompass(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.startCompass({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartCompassCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartCompassCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartCompassCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StartDeviceMotionListening(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.startDeviceMotionListening({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartDeviceMotionListeningCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartDeviceMotionListeningCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartDeviceMotionListeningCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StopAccelerometer(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.stopAccelerometer({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopAccelerometerCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopAccelerometerCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopAccelerometerCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StopBeaconDiscovery(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.stopBeaconDiscovery({
            ...config,
            success(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('StopBeaconDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('StopBeaconDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BeaconError', res);
                moduleHelper.send('StopBeaconDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StopBluetoothDevicesDiscovery(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.stopBluetoothDevicesDiscovery({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('StopBluetoothDevicesDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('StopBluetoothDevicesDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('StopBluetoothDevicesDiscoveryCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StopCompass(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.stopCompass({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopCompassCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopCompassCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopCompassCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StopDeviceMotionListening(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.stopDeviceMotionListening({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopDeviceMotionListeningCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopDeviceMotionListeningCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopDeviceMotionListeningCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StopFaceDetect(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.stopFaceDetect({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopFaceDetectCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopFaceDetectCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StopFaceDetectCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_UpdateKeyboard(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.updateKeyboard({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateKeyboardCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateKeyboardCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateKeyboardCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_UpdateShareMenu(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.updateShareMenu({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateShareMenuCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateShareMenuCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateShareMenuCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_UpdateVoIPChatMuteConfig(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.updateVoIPChatMuteConfig({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateVoIPChatMuteConfigCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateVoIPChatMuteConfigCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateVoIPChatMuteConfigCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_UpdateWeChatApp(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.updateWeChatApp({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateWeChatAppCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateWeChatAppCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('UpdateWeChatAppCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_VibrateLong(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.vibrateLong({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('VibrateLongCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('VibrateLongCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('VibrateLongCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_VibrateShort(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.vibrateShort({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('VibrateShortCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('VibrateShortFailCallbackResult', res);
                moduleHelper.send('VibrateShortCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('VibrateShortCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_WriteBLECharacteristicValue(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.writeBLECharacteristicValue({
            ...config,
            success(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('WriteBLECharacteristicValueCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('WriteBLECharacteristicValueCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('BluetoothError', res);
                moduleHelper.send('WriteBLECharacteristicValueCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_StartGameLive(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.startGameLive({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartGameLiveCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartGameLiveCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('StartGameLiveCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_CheckGameLiveEnabled(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.checkGameLiveEnabled({
            ...config,
            success(res) {
                formatResponse('CheckGameLiveEnabledSuccessCallbackOption', res);
                moduleHelper.send('CheckGameLiveEnabledCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckGameLiveEnabledCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('CheckGameLiveEnabledCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetUserCurrentGameliveInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getUserCurrentGameliveInfo({
            ...config,
            success(res) {
                formatResponse('GetUserCurrentGameliveInfoSuccessCallbackOption', res);
                moduleHelper.send('GetUserCurrentGameliveInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserCurrentGameliveInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserCurrentGameliveInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetUserRecentGameLiveInfo(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getUserRecentGameLiveInfo({
            ...config,
            success(res) {
                formatResponse('GetUserGameLiveDetailsSuccessCallbackOption', res);
                moduleHelper.send('GetUserRecentGameLiveInfoCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserRecentGameLiveInfoCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserRecentGameLiveInfoCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_GetUserGameLiveDetails(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.getUserGameLiveDetails({
            ...config,
            success(res) {
                formatResponse('GetUserGameLiveDetailsSuccessCallbackOption', res);
                moduleHelper.send('GetUserGameLiveDetailsCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserGameLiveDetailsCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('GetUserGameLiveDetailsCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenChannelsLiveCollection(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openChannelsLiveCollection({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsLiveCollectionCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsLiveCollectionCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenChannelsLiveCollectionCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenPage(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openPage({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenPageCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenPageCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenPageCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequestMidasPaymentGameItem(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestMidasPaymentGameItem({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequestMidasPaymentGameItemCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('MidasPaymentGameItemError', res);
                moduleHelper.send('RequestMidasPaymentGameItemCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('MidasPaymentGameItemError', res);
                moduleHelper.send('RequestMidasPaymentGameItemCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_RequestSubscribeLiveActivity(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.requestSubscribeLiveActivity({
            ...config,
            success(res) {
                formatResponse('RequestSubscribeLiveActivitySuccessCallbackResult', res);
                moduleHelper.send('RequestSubscribeLiveActivityCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequestSubscribeLiveActivityCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('RequestSubscribeLiveActivityCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_OpenBusinessView(conf, callbackId) {
        const config = formatJsonStr(conf);
        tj.openBusinessView({
            ...config,
            success(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenBusinessViewCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenBusinessViewCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('OpenBusinessViewCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
    },
    M233_ExitPointerLock() {
        tj.exitPointerLock();
    },
    M233_OperateGameRecorderVideo(option) {
        tj.operateGameRecorderVideo(formatJsonStr(option));
    },
    M233_RemoveStorageSync(key) {
        tj.removeStorageSync(key);
    },
    M233_ReportEvent(eventId, data) {
        tj.reportEvent(eventId, formatJsonStr(data));
    },
    M233_ReportMonitor(name, value) {
        tj.reportMonitor(name, value);
    },
    M233_ReportPerformance(id, value, dimensions) {
        tj.reportPerformance(id, value, dimensions);
    },
    M233_ReportUserBehaviorBranchAnalytics(option) {
        tj.reportUserBehaviorBranchAnalytics(formatJsonStr(option));
    },
    M233_RequestPointerLock() {
        tj.requestPointerLock();
    },
    M233_ReserveChannelsLive(option) {
        tj.reserveChannelsLive(formatJsonStr(option));
    },
    M233_RevokeBufferURL(url) {
        tj.revokeBufferURL(url);
    },
    M233_SetPreferredFramesPerSecond(fps) {
        tj.setPreferredFramesPerSecond(fps);
    },
    M233_SetStorageSync(key, data) {
        tj.setStorageSync(key, formatJsonStr(data));
    },
    M233_ShareAppMessage(option) {
        tj.shareAppMessage(formatJsonStr(option));
    },
    M233_TriggerGC() {
        tj.triggerGC();
    },
    M233_OnAccelerometerChange() {
        if (!OnAccelerometerChangeList) {
            OnAccelerometerChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnAccelerometerChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnAccelerometerChangeCallback', resStr);
        };
        OnAccelerometerChangeList.push(callback);
        tj.onAccelerometerChange(callback);
    },
    M233_OffAccelerometerChange() {
        (OnAccelerometerChangeList || []).forEach((v) => {
            tj.offAccelerometerChange(v);
        });
    },
    M233_OnAudioInterruptionBegin() {
        if (!OnAudioInterruptionBeginList) {
            OnAudioInterruptionBeginList = [];
        }
        const callback = (res) => {
            formatResponse('GeneralCallbackResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnAudioInterruptionBeginCallback', resStr);
        };
        OnAudioInterruptionBeginList.push(callback);
        tj.onAudioInterruptionBegin(callback);
    },
    M233_OffAudioInterruptionBegin() {
        (OnAudioInterruptionBeginList || []).forEach((v) => {
            tj.offAudioInterruptionBegin(v);
        });
    },
    M233_OnAudioInterruptionEnd() {
        if (!OnAudioInterruptionEndList) {
            OnAudioInterruptionEndList = [];
        }
        const callback = (res) => {
            formatResponse('GeneralCallbackResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnAudioInterruptionEndCallback', resStr);
        };
        OnAudioInterruptionEndList.push(callback);
        tj.onAudioInterruptionEnd(callback);
    },
    M233_OffAudioInterruptionEnd() {
        (OnAudioInterruptionEndList || []).forEach((v) => {
            tj.offAudioInterruptionEnd(v);
        });
    },
    M233_OnBLEConnectionStateChange() {
        if (!OnBLEConnectionStateChangeList) {
            OnBLEConnectionStateChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnBLEConnectionStateChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBLEConnectionStateChangeCallback', resStr);
        };
        OnBLEConnectionStateChangeList.push(callback);
        tj.onBLEConnectionStateChange(callback);
    },
    M233_OffBLEConnectionStateChange() {
        (OnBLEConnectionStateChangeList || []).forEach((v) => {
            tj.offBLEConnectionStateChange(v);
        });
    },
    M233_OnBLEMTUChange() {
        if (!OnBLEMTUChangeList) {
            OnBLEMTUChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnBLEMTUChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBLEMTUChangeCallback', resStr);
        };
        OnBLEMTUChangeList.push(callback);
        tj.onBLEMTUChange(callback);
    },
    M233_OffBLEMTUChange() {
        (OnBLEMTUChangeList || []).forEach((v) => {
            tj.offBLEMTUChange(v);
        });
    },
    M233_OnBLEPeripheralConnectionStateChanged() {
        if (!OnBLEPeripheralConnectionStateChangedList) {
            OnBLEPeripheralConnectionStateChangedList = [];
        }
        const callback = (res) => {
            formatResponse('OnBLEPeripheralConnectionStateChangedListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBLEPeripheralConnectionStateChangedCallback', resStr);
        };
        OnBLEPeripheralConnectionStateChangedList.push(callback);
        tj.onBLEPeripheralConnectionStateChanged(callback);
    },
    M233_OffBLEPeripheralConnectionStateChanged() {
        (OnBLEPeripheralConnectionStateChangedList || []).forEach((v) => {
            tj.offBLEPeripheralConnectionStateChanged(v);
        });
    },
    M233_OnBackgroundFetchData() {
        const callback = (res) => {
            formatResponse('OnBackgroundFetchDataListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBackgroundFetchDataCallback', resStr);
        };
        tj.onBackgroundFetchData(callback);
    },
    M233_OnBeaconServiceChange() {
        if (!OnBeaconServiceChangeList) {
            OnBeaconServiceChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnBeaconServiceChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBeaconServiceChangeCallback', resStr);
        };
        OnBeaconServiceChangeList.push(callback);
        tj.onBeaconServiceChange(callback);
    },
    M233_OffBeaconServiceChange() {
        (OnBeaconServiceChangeList || []).forEach((v) => {
            tj.offBeaconServiceChange(v);
        });
    },
    M233_OnBeaconUpdate() {
        if (!OnBeaconUpdateList) {
            OnBeaconUpdateList = [];
        }
        const callback = (res) => {
            formatResponse('OnBeaconUpdateListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBeaconUpdateCallback', resStr);
        };
        OnBeaconUpdateList.push(callback);
        tj.onBeaconUpdate(callback);
    },
    M233_OffBeaconUpdate() {
        (OnBeaconUpdateList || []).forEach((v) => {
            tj.offBeaconUpdate(v);
        });
    },
    M233_OnBluetoothAdapterStateChange() {
        if (!OnBluetoothAdapterStateChangeList) {
            OnBluetoothAdapterStateChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnBluetoothAdapterStateChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBluetoothAdapterStateChangeCallback', resStr);
        };
        OnBluetoothAdapterStateChangeList.push(callback);
        tj.onBluetoothAdapterStateChange(callback);
    },
    M233_OffBluetoothAdapterStateChange() {
        (OnBluetoothAdapterStateChangeList || []).forEach((v) => {
            tj.offBluetoothAdapterStateChange(v);
        });
    },
    M233_OnBluetoothDeviceFound() {
        if (!OnBluetoothDeviceFoundList) {
            OnBluetoothDeviceFoundList = [];
        }
        const callback = (res) => {
            formatResponse('OnBluetoothDeviceFoundListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnBluetoothDeviceFoundCallback', resStr);
        };
        OnBluetoothDeviceFoundList.push(callback);
        tj.onBluetoothDeviceFound(callback);
    },
    M233_OffBluetoothDeviceFound() {
        (OnBluetoothDeviceFoundList || []).forEach((v) => {
            tj.offBluetoothDeviceFound(v);
        });
    },
    M233_OnCompassChange() {
        if (!OnCompassChangeList) {
            OnCompassChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnCompassChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnCompassChangeCallback', resStr);
        };
        OnCompassChangeList.push(callback);
        tj.onCompassChange(callback);
    },
    M233_OffCompassChange() {
        (OnCompassChangeList || []).forEach((v) => {
            tj.offCompassChange(v);
        });
    },
    M233_OnDeviceMotionChange() {
        if (!OnDeviceMotionChangeList) {
            OnDeviceMotionChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnDeviceMotionChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnDeviceMotionChangeCallback', resStr);
        };
        OnDeviceMotionChangeList.push(callback);
        tj.onDeviceMotionChange(callback);
    },
    M233_OffDeviceMotionChange() {
        (OnDeviceMotionChangeList || []).forEach((v) => {
            tj.offDeviceMotionChange(v);
        });
    },
    M233_OnDeviceOrientationChange() {
        if (!OnDeviceOrientationChangeList) {
            OnDeviceOrientationChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnDeviceOrientationChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnDeviceOrientationChangeCallback', resStr);
        };
        OnDeviceOrientationChangeList.push(callback);
        tj.onDeviceOrientationChange(callback);
    },
    M233_OffDeviceOrientationChange() {
        (OnDeviceOrientationChangeList || []).forEach((v) => {
            tj.offDeviceOrientationChange(v);
        });
    },
    M233_OnError() {
        if (!OnErrorList) {
            OnErrorList = [];
        }
        const callback = (res) => {
            formatResponse('Error', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnErrorCallback', resStr);
        };
        OnErrorList.push(callback);
        tj.onError(callback);
    },
    M233_OffError() {
        (OnErrorList || []).forEach((v) => {
            tj.offError(v);
        });
    },
    M233_OnHide() {
        if (!OnHideList) {
            OnHideList = [];
        }
        const callback = (res) => {
            formatResponse('GeneralCallbackResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnHideCallback', resStr);
        };
        OnHideList.push(callback);
        tj.onHide(callback);
    },
    M233_OffHide() {
        (OnHideList || []).forEach((v) => {
            tj.offHide(v);
        });
    },
    M233_OnInteractiveStorageModified() {
        if (!OnInteractiveStorageModifiedList) {
            OnInteractiveStorageModifiedList = [];
        }
        const callback = (res) => {
            const resStr = res;
            moduleHelper.send('_OnInteractiveStorageModifiedCallback', resStr);
        };
        OnInteractiveStorageModifiedList.push(callback);
        tj.onInteractiveStorageModified(callback);
    },
    M233_OffInteractiveStorageModified() {
        (OnInteractiveStorageModifiedList || []).forEach((v) => {
            tj.offInteractiveStorageModified(v);
        });
    },
    M233_OnKeyDown() {
        if (!OnKeyDownList) {
            OnKeyDownList = [];
        }
        const callback = (res) => {
            formatResponse('OnKeyDownListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnKeyDownCallback', resStr);
        };
        OnKeyDownList.push(callback);
        tj.onKeyDown(callback);
    },
    M233_OffKeyDown() {
        (OnKeyDownList || []).forEach((v) => {
            tj.offKeyDown(v);
        });
    },
    M233_OnKeyUp() {
        if (!OnKeyUpList) {
            OnKeyUpList = [];
        }
        const callback = (res) => {
            formatResponse('OnKeyDownListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnKeyUpCallback', resStr);
        };
        OnKeyUpList.push(callback);
        tj.onKeyUp(callback);
    },
    M233_OffKeyUp() {
        (OnKeyUpList || []).forEach((v) => {
            tj.offKeyUp(v);
        });
    },
    M233_OnKeyboardComplete() {
        if (!OnKeyboardCompleteList) {
            OnKeyboardCompleteList = [];
        }
        const callback = (res) => {
            formatResponse('OnKeyboardInputListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnKeyboardCompleteCallback', resStr);
        };
        OnKeyboardCompleteList.push(callback);
        tj.onKeyboardComplete(callback);
    },
    M233_OffKeyboardComplete() {
        (OnKeyboardCompleteList || []).forEach((v) => {
            tj.offKeyboardComplete(v);
        });
    },
    M233_OnKeyboardConfirm() {
        if (!OnKeyboardConfirmList) {
            OnKeyboardConfirmList = [];
        }
        const callback = (res) => {
            formatResponse('OnKeyboardInputListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnKeyboardConfirmCallback', resStr);
        };
        OnKeyboardConfirmList.push(callback);
        tj.onKeyboardConfirm(callback);
    },
    M233_OffKeyboardConfirm() {
        (OnKeyboardConfirmList || []).forEach((v) => {
            tj.offKeyboardConfirm(v);
        });
    },
    M233_OnKeyboardHeightChange() {
        if (!OnKeyboardHeightChangeList) {
            OnKeyboardHeightChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnKeyboardHeightChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnKeyboardHeightChangeCallback', resStr);
        };
        OnKeyboardHeightChangeList.push(callback);
        tj.onKeyboardHeightChange(callback);
    },
    M233_OffKeyboardHeightChange() {
        (OnKeyboardHeightChangeList || []).forEach((v) => {
            tj.offKeyboardHeightChange(v);
        });
    },
    M233_OnKeyboardInput() {
        if (!OnKeyboardInputList) {
            OnKeyboardInputList = [];
        }
        const callback = (res) => {
            formatResponse('OnKeyboardInputListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnKeyboardInputCallback', resStr);
        };
        OnKeyboardInputList.push(callback);
        tj.onKeyboardInput(callback);
    },
    M233_OffKeyboardInput() {
        (OnKeyboardInputList || []).forEach((v) => {
            tj.offKeyboardInput(v);
        });
    },
    M233_OnMemoryWarning() {
        if (!OnMemoryWarningList) {
            OnMemoryWarningList = [];
        }
        const callback = (res) => {
            formatResponse('OnMemoryWarningListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnMemoryWarningCallback', resStr);
        };
        OnMemoryWarningList.push(callback);
        tj.onMemoryWarning(callback);
    },
    M233_OffMemoryWarning() {
        (OnMemoryWarningList || []).forEach((v) => {
            tj.offMemoryWarning(v);
        });
    },
    M233_OnMessage() {
        const callback = (res) => {
            const resStr = res;
            moduleHelper.send('_OnMessageCallback', resStr);
        };
        tj.onMessage(callback);
    },
    M233_OnMouseDown() {
        if (!OnMouseDownList) {
            OnMouseDownList = [];
        }
        const callback = (res) => {
            formatResponse('OnMouseDownListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnMouseDownCallback', resStr);
        };
        OnMouseDownList.push(callback);
        tj.onMouseDown(callback);
    },
    M233_OffMouseDown() {
        (OnMouseDownList || []).forEach((v) => {
            tj.offMouseDown(v);
        });
    },
    M233_OnMouseMove() {
        if (!OnMouseMoveList) {
            OnMouseMoveList = [];
        }
        const callback = (res) => {
            formatResponse('OnMouseMoveListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnMouseMoveCallback', resStr);
        };
        OnMouseMoveList.push(callback);
        tj.onMouseMove(callback);
    },
    M233_OffMouseMove() {
        (OnMouseMoveList || []).forEach((v) => {
            tj.offMouseMove(v);
        });
    },
    M233_OnMouseUp() {
        if (!OnMouseUpList) {
            OnMouseUpList = [];
        }
        const callback = (res) => {
            formatResponse('OnMouseDownListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnMouseUpCallback', resStr);
        };
        OnMouseUpList.push(callback);
        tj.onMouseUp(callback);
    },
    M233_OffMouseUp() {
        (OnMouseUpList || []).forEach((v) => {
            tj.offMouseUp(v);
        });
    },
    M233_OnNetworkStatusChange() {
        if (!OnNetworkStatusChangeList) {
            OnNetworkStatusChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnNetworkStatusChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnNetworkStatusChangeCallback', resStr);
        };
        OnNetworkStatusChangeList.push(callback);
        tj.onNetworkStatusChange(callback);
    },
    M233_OffNetworkStatusChange() {
        (OnNetworkStatusChangeList || []).forEach((v) => {
            tj.offNetworkStatusChange(v);
        });
    },
    M233_OnNetworkWeakChange() {
        if (!OnNetworkWeakChangeList) {
            OnNetworkWeakChangeList = [];
        }
        const callback = (res) => {
            formatResponse('OnNetworkWeakChangeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnNetworkWeakChangeCallback', resStr);
        };
        OnNetworkWeakChangeList.push(callback);
        tj.onNetworkWeakChange(callback);
    },
    M233_OffNetworkWeakChange() {
        (OnNetworkWeakChangeList || []).forEach((v) => {
            tj.offNetworkWeakChange(v);
        });
    },
    M233_OnScreenRecordingStateChanged() {
        if (!OnScreenRecordingStateChangedList) {
            OnScreenRecordingStateChangedList = [];
        }
        const callback = (res) => {
            formatResponse('OnScreenRecordingStateChangedListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnScreenRecordingStateChangedCallback', resStr);
        };
        OnScreenRecordingStateChangedList.push(callback);
        tj.onScreenRecordingStateChanged(callback);
    },
    M233_OffScreenRecordingStateChanged() {
        (OnScreenRecordingStateChangedList || []).forEach((v) => {
            tj.offScreenRecordingStateChanged(v);
        });
    },
    M233_OnShareMessageToFriend() {
        const callback = (res) => {
            formatResponse('OnShareMessageToFriendListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnShareMessageToFriendCallback', resStr);
        };
        tj.onShareMessageToFriend(callback);
    },
    M233_OnShow() {
        if (!OnShowList) {
            OnShowList = [];
        }
        const callback = (res) => {
            formatResponse('OnShowListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnShowCallback', resStr);
        };
        OnShowList.push(callback);
        tj.onShow(callback);
    },
    M233_OffShow() {
        (OnShowList || []).forEach((v) => {
            tj.offShow(v);
        });
    },
    M233_OnUnhandledRejection() {
        if (!OnUnhandledRejectionList) {
            OnUnhandledRejectionList = [];
        }
        const callback = (res) => {
            formatResponse('OnUnhandledRejectionListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnUnhandledRejectionCallback', resStr);
        };
        OnUnhandledRejectionList.push(callback);
        tj.onUnhandledRejection(callback);
    },
    M233_OffUnhandledRejection() {
        (OnUnhandledRejectionList || []).forEach((v) => {
            tj.offUnhandledRejection(v);
        });
    },
    M233_OnUserCaptureScreen() {
        if (!OnUserCaptureScreenList) {
            OnUserCaptureScreenList = [];
        }
        const callback = (res) => {
            formatResponse('GeneralCallbackResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnUserCaptureScreenCallback', resStr);
        };
        OnUserCaptureScreenList.push(callback);
        tj.onUserCaptureScreen(callback);
    },
    M233_OffUserCaptureScreen() {
        (OnUserCaptureScreenList || []).forEach((v) => {
            tj.offUserCaptureScreen(v);
        });
    },
    M233_OnVoIPChatInterrupted() {
        if (!OnVoIPChatInterruptedList) {
            OnVoIPChatInterruptedList = [];
        }
        const callback = (res) => {
            formatResponse('OnVoIPChatInterruptedListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnVoIPChatInterruptedCallback', resStr);
        };
        OnVoIPChatInterruptedList.push(callback);
        tj.onVoIPChatInterrupted(callback);
    },
    M233_OffVoIPChatInterrupted() {
        (OnVoIPChatInterruptedList || []).forEach((v) => {
            tj.offVoIPChatInterrupted(v);
        });
    },
    M233_OnVoIPChatMembersChanged() {
        if (!OnVoIPChatMembersChangedList) {
            OnVoIPChatMembersChangedList = [];
        }
        const callback = (res) => {
            formatResponse('OnVoIPChatMembersChangedListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnVoIPChatMembersChangedCallback', resStr);
        };
        OnVoIPChatMembersChangedList.push(callback);
        tj.onVoIPChatMembersChanged(callback);
    },
    M233_OffVoIPChatMembersChanged() {
        (OnVoIPChatMembersChangedList || []).forEach((v) => {
            tj.offVoIPChatMembersChanged(v);
        });
    },
    M233_OnVoIPChatSpeakersChanged() {
        if (!OnVoIPChatSpeakersChangedList) {
            OnVoIPChatSpeakersChangedList = [];
        }
        const callback = (res) => {
            formatResponse('OnVoIPChatSpeakersChangedListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnVoIPChatSpeakersChangedCallback', resStr);
        };
        OnVoIPChatSpeakersChangedList.push(callback);
        tj.onVoIPChatSpeakersChanged(callback);
    },
    M233_OffVoIPChatSpeakersChanged() {
        (OnVoIPChatSpeakersChangedList || []).forEach((v) => {
            tj.offVoIPChatSpeakersChanged(v);
        });
    },
    M233_OnVoIPChatStateChanged() {
        if (!OnVoIPChatStateChangedList) {
            OnVoIPChatStateChangedList = [];
        }
        const callback = (res) => {
            formatResponse('OnVoIPChatStateChangedListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnVoIPChatStateChangedCallback', resStr);
        };
        OnVoIPChatStateChangedList.push(callback);
        tj.onVoIPChatStateChanged(callback);
    },
    M233_OffVoIPChatStateChanged() {
        (OnVoIPChatStateChangedList || []).forEach((v) => {
            tj.offVoIPChatStateChanged(v);
        });
    },
    M233_OnWheel() {
        if (!OnWheelList) {
            OnWheelList = [];
        }
        const callback = (res) => {
            formatResponse('OnWheelListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnWheelCallback', resStr);
        };
        OnWheelList.push(callback);
        tj.onWheel(callback);
    },
    M233_OffWheel() {
        (OnWheelList || []).forEach((v) => {
            tj.offWheel(v);
        });
    },
    M233_OnWindowResize() {
        if (!OnWindowResizeList) {
            OnWindowResizeList = [];
        }
        const callback = (res) => {
            formatResponse('OnWindowResizeListenerResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnWindowResizeCallback', resStr);
        };
        OnWindowResizeList.push(callback);
        tj.onWindowResize(callback);
    },
    M233_OffWindowResize() {
        (OnWindowResizeList || []).forEach((v) => {
            tj.offWindowResize(v);
        });
    },
    M233_OnAddToFavorites() {
        const callback = (res) => {
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnAddToFavoritesCallback', resStr);
            return tjOnAddToFavoritesResolveConf;
        };
        tj.onAddToFavorites(callback);
    },
    M233_OnAddToFavorites_Resolve(conf) {
        try {
            tjOnAddToFavoritesResolveConf = formatJsonStr(conf);
            return;
        }
        catch (e) {
        }
        tjOnAddToFavoritesResolveConf = {};
    },
    M233_OffAddToFavorites() {
        tj.offAddToFavorites();
    },
    M233_OnCopyUrl() {
        const callback = (res) => {
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnCopyUrlCallback', resStr);
            return tjOnCopyUrlResolveConf;
        };
        tj.onCopyUrl(callback);
    },
    M233_OnCopyUrl_Resolve(conf) {
        try {
            tjOnCopyUrlResolveConf = formatJsonStr(conf);
            return;
        }
        catch (e) {
        }
        tjOnCopyUrlResolveConf = {};
    },
    M233_OffCopyUrl() {
        tj.offCopyUrl();
    },
    M233_OnHandoff() {
        const callback = (res) => {
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnHandoffCallback', resStr);
            return tjOnHandoffResolveConf;
        };
        tj.onHandoff(callback);
    },
    M233_OnHandoff_Resolve(conf) {
        try {
            tjOnHandoffResolveConf = formatJsonStr(conf);
            return;
        }
        catch (e) {
        }
        tjOnHandoffResolveConf = {};
    },
    M233_OffHandoff() {
        tj.offHandoff();
    },
    M233_OnShareTimeline() {
        const callback = (res) => {
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnShareTimelineCallback', resStr);
            return tjOnShareTimelineResolveConf;
        };
        tj.onShareTimeline(callback);
    },
    M233_OnShareTimeline_Resolve(conf) {
        try {
            tjOnShareTimelineResolveConf = formatJsonStr(conf);
            return;
        }
        catch (e) {
        }
        tjOnShareTimelineResolveConf = {};
    },
    M233_OffShareTimeline() {
        tj.offShareTimeline();
    },
    M233_OnGameLiveStateChange() {
        const callback = (res) => {
            formatResponse('OnGameLiveStateChangeCallbackResult', res);
            const resStr = stringifyRes(res);
            moduleHelper.send('_OnGameLiveStateChangeCallback', resStr);
            return tjOnGameLiveStateChangeResolveConf;
        };
        tj.onGameLiveStateChange(callback);
    },
    M233_OnGameLiveStateChange_Resolve(conf) {
        try {
            tjOnGameLiveStateChangeResolveConf = formatJsonStr(conf);
            return;
        }
        catch (e) {
        }
        tjOnGameLiveStateChangeResolveConf = {};
    },
    M233_OffGameLiveStateChange() {
        tj.offGameLiveStateChange();
    },
    M233_SetHandoffQuery(query) {
        const res = tj.setHandoffQuery(formatJsonStr(query));
        return res;
    },
    M233_GetAccountInfoSync() {
        const res = tj.getAccountInfoSync();
        formatResponse('AccountInfo', res);
        return JSON.stringify(res);
    },
    M233_GetAppAuthorizeSetting() {
        const res = tj.getAppAuthorizeSetting();
        formatResponse('AppAuthorizeSetting', JSON.parse(JSON.stringify(res)));
        return JSON.stringify(res);
    },
    M233_GetAppBaseInfo() {
        const res = tj.getAppBaseInfo();
        formatResponse('AppBaseInfo', res);
        return JSON.stringify(res);
    },
    M233_GetBatteryInfoSync() {
        const res = tj.getBatteryInfoSync();
        formatResponse('GetBatteryInfoSyncResult', res);
        return JSON.stringify(res);
    },
    M233_GetDeviceInfo() {
        const res = tj.getDeviceInfo();
        formatResponse('DeviceInfo', res);
        return JSON.stringify(res);
    },
    M233_GetEnterOptionsSync() {
        const res = tj.getEnterOptionsSync();
        formatResponse('EnterOptionsGame', res);
        return JSON.stringify(res);
    },
    M233_GetExptInfoSync(keys) {
        const res = tj.getExptInfoSync(formatJsonStr(keys));
        formatResponse('IAnyObject', res);
        return JSON.stringify(res);
    },
    M233_GetExtConfigSync() {
        const res = tj.getExtConfigSync();
        formatResponse('IAnyObject', res);
        return JSON.stringify(res);
    },
    M233_GetLaunchOptionsSync() {
        const res = tj.getLaunchOptionsSync();
        formatResponse('LaunchOptionsGame', res);
        return JSON.stringify(res);
    },
    M233_GetMenuButtonBoundingClientRect() {
        const res = tj.getMenuButtonBoundingClientRect();
        formatResponse('ClientRect', res);
        return JSON.stringify(res);
    },
    M233_GetStorageInfoSync() {
        const res = tj.getStorageInfoSync();
        formatResponse('GetStorageInfoSyncOption', res);
        return JSON.stringify(res);
    },
    M233_GetSystemInfoSync() {
        const res = tj.getSystemInfoSync();
        formatResponse('SystemInfo', res);
        return JSON.stringify(res);
    },
    M233_GetSystemSetting() {
        const res = tj.getSystemSetting();
        formatResponse('SystemSetting', JSON.parse(JSON.stringify(res)));
        return JSON.stringify(res);
    },
    M233_GetWindowInfo() {
        const res = tj.getWindowInfo();
        formatResponse('WindowInfo', res);
        return JSON.stringify(res);
    },
    M233_CreateImageData() {
        const res = tj.createImageData();
        formatResponse('ImageData', res);
        return JSON.stringify(res);
    },
    M233_CreatePath2D() {
        const res = tj.createPath2D();
        formatResponse('Path2D', res);
        return JSON.stringify(res);
    },
    M233_IsPointerLocked() {
        const res = tj.isPointerLocked();
        return res;
    },
    M233_IsVKSupport(version) {
        const res = tj.isVKSupport(formatJsonStr(version));
        return res;
    },
    M233_SetCursor(path, x, y) {
        const res = tj.setCursor(formatJsonStr(path), x, y);
        return res;
    },
    M233_SetMessageToFriendQuery(option) {
        const res = tj.setMessageToFriendQuery(formatJsonStr(option));
        return res;
    },
    M233_GetTextLineHeight(option) {
        const res = tj.getTextLineHeight(formatJsonStr(option));
        return res;
    },
    M233_LoadFont(path) {
        const res = tj.loadFont(formatJsonStr(path));
        return res;
    },
    M233_GetGameLiveState() {
        const res = tj.getGameLiveState();
        formatResponse('GameLiveState', res);
        return JSON.stringify(res);
    },
    M233_DownloadFile(conf) {
        const config = formatJsonStr(conf);
        const callbackId = uid();
        const obj = tj.downloadFile({
            ...config,
            success(res) {
                formatResponse('DownloadFileSuccessCallbackResult', res);
                moduleHelper.send('DownloadFileCallback', JSON.stringify({
                    callbackId, type: 'success', res: JSON.stringify(res),
                }));
            },
            fail(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('DownloadFileCallback', JSON.stringify({
                    callbackId, type: 'fail', res: JSON.stringify(res),
                }));
            },
            complete(res) {
                formatResponse('GeneralCallbackResult', res);
                moduleHelper.send('DownloadFileCallback', JSON.stringify({
                    callbackId, type: 'complete', res: JSON.stringify(res),
                }));
            },
        });
        DownloadTaskList[callbackId] = obj;
        return callbackId;
    },
    M233_CreateFeedbackButton(option) {
        const obj = tj.createFeedbackButton(formatJsonStr(option));
        const key = uid();
        FeedbackButtonList[key] = obj;
        return key;
    },
    M233_GetLogManager(option) {
        const obj = tj.getLogManager(formatJsonStr(option));
        const key = uid();
        LogManagerList[key] = obj;
        return key;
    },
    M233_GetRealtimeLogManager() {
        const obj = tj.getRealtimeLogManager();
        const key = uid();
        RealtimeLogManagerList[key] = obj;
        return key;
    },
    M233_GetUpdateManager() {
        const obj = tj.getUpdateManager();
        const key = uid();
        UpdateManagerList[key] = obj;
        return key;
    },
    M233_CreateVideoDecoder() {
        const obj = tj.createVideoDecoder();
        const key = uid();
        VideoDecoderList[key] = obj;
        return key;
    },
    M233_DownloadTaskAbort(id) {
        const obj = getDownloadTaskObject(id);
        if (!obj) {
            return;
        }
        obj.abort();
    },
    M233_DownloadTaskOffHeadersReceived(id) {
        const obj = getDownloadTaskObject(id);
        if (!obj) {
            return;
        }
        offEventCallback(tjDownloadTaskHeadersReceivedList, (v) => {
            obj.offHeadersReceived(v);
        }, id);
    },
    M233_DownloadTaskOffProgressUpdate(id) {
        const obj = getDownloadTaskObject(id);
        if (!obj) {
            return;
        }
        offEventCallback(tjDownloadTaskProgressUpdateList, (v) => {
            obj.offProgressUpdate(v);
        }, id);
    },
    M233_DownloadTaskOnHeadersReceived(id) {
        const obj = getDownloadTaskObject(id);
        if (!obj) {
            return;
        }
        const callback = onEventCallback(tjDownloadTaskHeadersReceivedList, '_DownloadTaskOnHeadersReceivedCallback', id, id);
        obj.onHeadersReceived(callback);
    },
    M233_DownloadTaskOnProgressUpdate(id) {
        const obj = getDownloadTaskObject(id);
        if (!obj) {
            return;
        }
        const callback = onEventCallback(tjDownloadTaskProgressUpdateList, '_DownloadTaskOnProgressUpdateCallback', id, id);
        obj.onProgressUpdate(callback);
    },
    M233FeedbackButtonSetProperty(id, key, value) {
        const obj = getFeedbackButtonObject(id);
        if (!obj) {
            return;
        }
        if (/^\s*(\{.*\}|\[.*\])\s*$/.test(value)) {
            try {
                const jsonValue = JSON.parse(value);
                Object.assign(obj[key], jsonValue);
            }
            catch (e) {
                obj[key] = value;
            }
        }
        else {
            obj[key] = value;
        }
    },
    M233_FeedbackButtonDestroy(id) {
        const obj = getFeedbackButtonObject(id);
        if (!obj) {
            return;
        }
        obj.destroy();
    },
    M233_FeedbackButtonHide(id) {
        const obj = getFeedbackButtonObject(id);
        if (!obj) {
            return;
        }
        obj.hide();
    },
    M233_FeedbackButtonOffTap(id) {
        const obj = getFeedbackButtonObject(id);
        if (!obj) {
            return;
        }
        offEventCallback(tjFeedbackButtonTapList, (v) => {
            obj.offTap(v);
        }, id);
    },
    M233_FeedbackButtonOnTap(id) {
        const obj = getFeedbackButtonObject(id);
        if (!obj) {
            return;
        }
        const callback = onEventCallback(tjFeedbackButtonTapList, '_FeedbackButtonOnTapCallback', id, id);
        obj.onTap(callback);
    },
    M233_FeedbackButtonShow(id) {
        const obj = getFeedbackButtonObject(id);
        if (!obj) {
            return;
        }
        obj.show();
    },
    M233_LogManagerDebug(id, args) {
        const obj = getLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.debug(args);
    },
    M233_LogManagerInfo(id, args) {
        const obj = getLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.info(args);
    },
    M233_LogManagerLog(id, args) {
        const obj = getLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.log(args);
    },
    M233_LogManagerWarn(id, args) {
        const obj = getLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.warn(args);
    },
    M233_RealtimeLogManagerAddFilterMsg(id, msg) {
        const obj = getRealtimeLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.addFilterMsg(msg);
    },
    M233_RealtimeLogManagerError(id, args) {
        const obj = getRealtimeLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.error(args);
    },
    M233_RealtimeLogManagerInfo(id, args) {
        const obj = getRealtimeLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.info(args);
    },
    M233_RealtimeLogManagerSetFilterMsg(id, msg) {
        const obj = getRealtimeLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.setFilterMsg(msg);
    },
    M233_RealtimeLogManagerWarn(id, args) {
        const obj = getRealtimeLogManagerObject(id);
        if (!obj) {
            return;
        }
        obj.warn(args);
    },
    M233_UpdateManagerApplyUpdate(id) {
        const obj = getUpdateManagerObject(id);
        if (!obj) {
            return;
        }
        obj.applyUpdate();
    },
    M233_UpdateManagerOnCheckForUpdate(id) {
        const obj = getUpdateManagerObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            formatResponse('OnCheckForUpdateListenerResult', res);
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_UpdateManagerOnCheckForUpdateCallback', resStr);
        };
        obj.onCheckForUpdate(callback);
    },
    M233_UpdateManagerOnUpdateFailed(id) {
        const obj = getUpdateManagerObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            formatResponse('GeneralCallbackResult', res);
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_UpdateManagerOnUpdateFailedCallback', resStr);
        };
        obj.onUpdateFailed(callback);
    },
    M233_UpdateManagerOnUpdateReady(id) {
        const obj = getUpdateManagerObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            formatResponse('GeneralCallbackResult', res);
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_UpdateManagerOnUpdateReadyCallback', resStr);
        };
        obj.onUpdateReady(callback);
    },
    M233_VideoDecoderGetFrameData(id) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return JSON.stringify(formatResponse('FrameDataOptions'));
        }
        return JSON.stringify(formatResponse('FrameDataOptions', obj.getFrameData(), id));
    },
    M233_VideoDecoderRemove(id) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return;
        }
        obj.remove();
    },
    M233_VideoDecoderSeek(id, position) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return;
        }
        obj.seek(position);
    },
    M233_VideoDecoderStart(id, option) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return;
        }
        obj.start(formatJsonStr(option));
    },
    M233_VideoDecoderStop(id) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return;
        }
        obj.stop();
    },
    M233_VideoDecoderOff(id, eventName) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return;
        }
        offEventCallback(tjVideoDecoderList, (v) => {
            obj.off(eventName, v);
        }, id);
    },
    M233_VideoDecoderOn(id, eventName) {
        const obj = getVideoDecoderObject(id);
        if (!obj) {
            return;
        }
        const callback = onEventCallback(tjVideoDecoderList, '_VideoDecoderOnCallback', id, id + eventName);
        obj.on(eventName, callback);
    },
};
