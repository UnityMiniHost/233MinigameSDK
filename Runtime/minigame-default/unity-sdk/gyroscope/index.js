import { formatJsonStr, formatResponse, convertDataToPointer } from '../utils';
let tjStartGyroscopeCallback;
let tjStopGyroscopeCallback;
let tjOnGyroscopeChangeCallback;
const OnGyroscopeChange = (res) => {
    formatResponse('OnGyroscopeChangeListenerResult', res);
    const xPtr = convertDataToPointer(res.x);
    const yPtr = convertDataToPointer(res.y);
    const zPtr = convertDataToPointer(res.z);
    GameGlobal.Module.dynCall_viii(tjOnGyroscopeChangeCallback, xPtr, yPtr, zPtr);
    GameGlobal.Module._free(xPtr);
    GameGlobal.Module._free(yPtr);
    GameGlobal.Module._free(zPtr);
};
function handleCallback(callback, id, callbackType, res) {
    formatResponse('GeneralCallbackResult', res);
    const idPtr = convertDataToPointer(id);
    const msgPtr = convertDataToPointer(res.errMsg);
    GameGlobal.Module.dynCall_viii(callback, idPtr, callbackType, msgPtr);
    GameGlobal.Module._free(idPtr);
    GameGlobal.Module._free(msgPtr);
}
function M233_StartGyroscope(id, conf) {
    const config = formatJsonStr(conf);
    tj.startGyroscope({
        ...config,
        success(res) {
            handleCallback(tjStartGyroscopeCallback, id, 2, res);
        },
        fail(res) {
            handleCallback(tjStartGyroscopeCallback, id, 1, res);
        },
        complete(res) {
            handleCallback(tjStartGyroscopeCallback, id, 0, res);
        },
    });
}
function M233_StopGyroscope(id, conf) {
    const config = formatJsonStr(conf);
    tj.stopGyroscope({
        ...config,
        success(res) {
            handleCallback(tjStopGyroscopeCallback, id, 2, res);
        },
        fail(res) {
            handleCallback(tjStopGyroscopeCallback, id, 1, res);
        },
        complete(res) {
            handleCallback(tjStopGyroscopeCallback, id, 0, res);
        },
    });
}
function M233_OnGyroscopeChange() {
    tj.onGyroscopeChange(OnGyroscopeChange);
}
function M233_OffGyroscopeChange() {
    tj.offGyroscopeChange();
}
function M233_RegisterStartGyroscopeCallback(callback) {
    tjStartGyroscopeCallback = callback;
}
function M233_RegisterStopGyroscopeCallback(callback) {
    tjStopGyroscopeCallback = callback;
}
function M233_RegisterOnGyroscopeChangeCallback(callback) {
    tjOnGyroscopeChangeCallback = callback;
}
export default {
    M233_StartGyroscope,
    M233_StopGyroscope,
    M233_OnGyroscopeChange,
    M233_OffGyroscopeChange,
    M233_RegisterStartGyroscopeCallback,
    M233_RegisterStopGyroscopeCallback,
    M233_RegisterOnGyroscopeChangeCallback,
};
