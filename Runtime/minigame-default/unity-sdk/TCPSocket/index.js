import { formatJsonStr, uid, onEventCallback, offEventCallback, getListObject, convertInfoToPointer, formatResponse, convertDataToPointer } from '../utils';
const TCPSocketList = {};
const tjTCPSocketBindWifiList = {};
const tjTCPSocketCloseList = {};
const tjTCPSocketConnectList = {};
const tjTCPSocketErrorList = {};
const tjTCPSocketMessageList = {};
const getTCPSocketObject = getListObject(TCPSocketList, 'TCPSocket');
let tjTCPSocketOnMessageCallback;
function M233_CreateTCPSocket() {
    const obj = tj.createTCPSocket();
    const key = uid();
    TCPSocketList[key] = obj;
    return key;
}
function M233_TCPSocketBindWifi(id, option) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.bindWifi(formatJsonStr(option));
}
function M233_TCPSocketClose(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.close();
    delete TCPSocketList[id];
}
function M233_TCPSocketConnect(id, option) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.connect(formatJsonStr(option));
}
function M233_TCPSocketWriteString(id, data) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.write(data);
}
function M233_TCPSocketWriteBuffer(id, dataPtr, dataLength) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    obj.write(GameGlobal.Module.HEAPU8.buffer.slice(dataPtr, dataPtr + dataLength));
}
function M233_TCPSocketOffBindWifi(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketBindWifiList, (v) => {
        obj.offBindWifi(v);
    }, id);
}
function M233_TCPSocketOffClose(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketCloseList, (v) => {
        obj.offClose(v);
    }, id);
}
function M233_TCPSocketOffConnect(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketConnectList, (v) => {
        obj.offConnect(v);
    }, id);
}
function M233_TCPSocketOffError(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketErrorList, (v) => {
        obj.offError(v);
    }, id);
}
function M233_TCPSocketOffMessage(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    offEventCallback(tjTCPSocketMessageList, (v) => {
        obj.offMessage(v);
    }, id);
}
function M233_TCPSocketOnBindWifi(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketBindWifiList, '_TCPSocketOnBindWifiCallback', id, id);
    obj.onBindWifi(callback);
}
function M233_TCPSocketOnClose(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketCloseList, '_TCPSocketOnCloseCallback', id, id);
    obj.onClose(callback);
}
function M233_TCPSocketOnConnect(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketConnectList, '_TCPSocketOnConnectCallback', id, id);
    obj.onConnect(callback);
}
function M233_TCPSocketOnError(id) {
    const obj = getTCPSocketObject(id);
    if (!obj) {
        return;
    }
    const callback = onEventCallback(tjTCPSocketErrorList, '_TCPSocketOnErrorCallback', id, id);
    obj.onError(callback);
}
function M233_TCPSocketOnMessage(id, needInfo) {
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
function M233_RegisterTCPSocketOnMessageCallback(callback) {
    tjTCPSocketOnMessageCallback = callback;
}
export default {
    M233_CreateTCPSocket,
    M233_TCPSocketBindWifi,
    M233_TCPSocketClose,
    M233_TCPSocketConnect,
    M233_TCPSocketWriteString,
    M233_TCPSocketWriteBuffer,
    M233_TCPSocketOffBindWifi,
    M233_TCPSocketOffClose,
    M233_TCPSocketOffConnect,
    M233_TCPSocketOffError,
    M233_TCPSocketOffMessage,
    M233_TCPSocketOnBindWifi,
    M233_TCPSocketOnClose,
    M233_TCPSocketOnConnect,
    M233_TCPSocketOnError,
    M233_TCPSocketOnMessage,
    M233_RegisterTCPSocketOnMessageCallback,
};
