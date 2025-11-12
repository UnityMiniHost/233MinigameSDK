import { formatJsonStr, uid, onEventCallback, offEventCallback, getListObject, convertInfoToPointer, formatResponse, convertDataToPointer } from '../utils';
const TCPSocketList = {};
const tjTCPSocketBindWifiList = {};
const tjTCPSocketCloseList = {};
const tjTCPSocketConnectList = {};
const tjTCPSocketErrorList = {};
const tjTCPSocketMessageList = {};
const getTCPSocketObject = getListObject(TCPSocketList, 'TCPSocket');
let tjTCPSocketOnMessageCallback;
function ESS_CreateTCPSocket() {
    const obj = tj.createTCPSocket();
    const key = uid();
    TCPSocketList[key] = obj;
    return key;
}
function ESS_TCPSocketBindWifi(id, option) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.bindWifi(formatJsonStr(option));
}
function ESS_TCPSocketClose(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.close();
    delete TCPSocketList[id];
}
function ESS_TCPSocketConnect(id, option) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.connect(formatJsonStr(option));
}
function ESS_TCPSocketWriteString(id, data) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.write(data);
}
function ESS_TCPSocketWriteBuffer(id, dataPtr, dataLength) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.write(GameGlobal.Module.HEAPU8.buffer.slice(dataPtr, dataPtr + dataLength));
}
function ESS_TCPSocketOffBindWifi(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketBindWifiList, (v) => {
        obj.offBindWifi(v);
    }, id);
}
function ESS_TCPSocketOffClose(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketCloseList, (v) => {
        obj.offClose(v);
    }, id);
}
function ESS_TCPSocketOffConnect(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketConnectList, (v) => {
        obj.offConnect(v);
    }, id);
}
function ESS_TCPSocketOffError(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketErrorList, (v) => {
        obj.offError(v);
    }, id);
}
function ESS_TCPSocketOffMessage(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketMessageList, (v) => {
        obj.offMessage(v);
    }, id);
}
function ESS_TCPSocketOnBindWifi(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketBindWifiList, '_TCPSocketOnBindWifiCallback', id, id);
    obj.onBindWifi(callback);
}
function ESS_TCPSocketOnClose(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketCloseList, '_TCPSocketOnCloseCallback', id, id);
    obj.onClose(callback);
}
function ESS_TCPSocketOnConnect(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketConnectList, '_TCPSocketOnConnectCallback', id, id);
    obj.onConnect(callback);
}
function ESS_TCPSocketOnError(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketErrorList, '_TCPSocketOnErrorCallback', id, id);
    obj.onError(callback);
}
function ESS_TCPSocketOnMessage(id, needInfo) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    if (!tjTCPSocketMessageList[id]) {
        tjTCPSocketMessageList[id] = [];
    }
    const callback = (res) => {
        formatResponse('TCPSocketOnMessageListenerResult', res);
        const idPtr = convertDataToPointer(id);
        const messagePtr = convertDataToPointer(res.message);
        if (needInfo) {
            const localInfoPtr = convertInfoToPointer(res.localInfo);
            const remoteInfoPtr = convertInfoToPointer(res.remoteInfo);
            GameGlobal.Module.dynCall_viiiii(tjTCPSocketOnMessageCallback, idPtr, messagePtr, res.message.length || res.message.byteLength, localInfoPtr, remoteInfoPtr);
            GameGlobal.Module._free(localInfoPtr);
            GameGlobal.Module._free(remoteInfoPtr);
        }
        else {
            GameGlobal.Module.dynCall_viiiii(tjTCPSocketOnMessageCallback, idPtr, messagePtr, res.message.length || res.message.byteLength, 0, 0);
        }
        GameGlobal.Module._free(idPtr);
        GameGlobal.Module._free(messagePtr);
    };
    tjTCPSocketMessageList[id].push(callback);
    obj.onMessage(callback);
}
function ESS_RegisterTCPSocketOnMessageCallback(callback) {
    tjTCPSocketOnMessageCallback = callback;
}
export default {
    ESS_CreateTCPSocket,
    ESS_TCPSocketBindWifi,
    ESS_TCPSocketClose,
    ESS_TCPSocketConnect,
    ESS_TCPSocketWriteString,
    ESS_TCPSocketWriteBuffer,
    ESS_TCPSocketOffBindWifi,
    ESS_TCPSocketOffClose,
    ESS_TCPSocketOffConnect,
    ESS_TCPSocketOffError,
    ESS_TCPSocketOffMessage,
    ESS_TCPSocketOnBindWifi,
    ESS_TCPSocketOnClose,
    ESS_TCPSocketOnConnect,
    ESS_TCPSocketOnError,
    ESS_TCPSocketOnMessage,
    ESS_RegisterTCPSocketOnMessageCallback,
};
