import moduleHelper from './module-helper';
import { formatJsonStr, getListObject, offEventCallback, onEventCallback } from './utils';
const uploadTaskList = {};
const tjUpdateTaskOnProgressList = {};
const tjUpdateTaskOnHeadersList = {};
const getObject = getListObject(uploadTaskList, 'uploadTask');
export default {
    M233_UploadFile(option, callbackId) {
        const conf = formatJsonStr(option);
        const obj = tj.uploadFile({
            ...conf,
            success: (res) => {
                moduleHelper.send('UploadFileCallback', JSON.stringify({
                    callbackId,
                    type: 'success',
                    res: JSON.stringify(res),
                }));
            },
            fail: (res) => {
                moduleHelper.send('UploadFileCallback', JSON.stringify({
                    callbackId,
                    type: 'fail',
                    res: JSON.stringify(res),
                }));
            },
            complete: (res) => {
                moduleHelper.send('UploadFileCallback', JSON.stringify({
                    callbackId,
                    type: 'complete',
                    res: JSON.stringify(res),
                }));
                setTimeout(() => {
                    if (uploadTaskList) {
                        delete uploadTaskList[callbackId];
                    }
                }, 0);
            },
        });
        uploadTaskList[callbackId] = obj;
    },
    M233UploadTaskAbort(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.abort();
    },
    M233UploadTaskOffHeadersReceived(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        offEventCallback(tjUpdateTaskOnHeadersList, (v) => {
            obj.offHeadersReceived(v);
        }, id);
    },
    M233UploadTaskOffProgressUpdate(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        offEventCallback(tjUpdateTaskOnProgressList, (v) => {
            obj.offProgressUpdate(v);
        }, id);
    },
    M233UploadTaskOnHeadersReceived(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = onEventCallback(tjUpdateTaskOnHeadersList, '_OnHeadersReceivedCallback', id);
        obj.onHeadersReceived(callback);
    },
    M233UploadTaskOnProgressUpdate(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = onEventCallback(tjUpdateTaskOnProgressList, '_OnProgressUpdateCallback', id);
        obj.onProgressUpdate(callback);
    },
};
