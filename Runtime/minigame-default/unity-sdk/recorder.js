import moduleHelper from './module-helper';
import { formatJsonStr, cacheArrayBuffer, getListObject, uid } from './utils';
const recorderManagerList = {};
const getObject = getListObject(recorderManagerList, 'video');
export default {
    M233_GetRecorderManager() {
        const id = uid();
        recorderManagerList[id] = tj.getRecorderManager();
        return id;
    },
    M233_OnRecorderError(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderErrorCallback', resStr);
        };
        obj.onError(callback);
    },
    M233_OnRecorderFrameRecorded(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            cacheArrayBuffer(id, res.frameBuffer);
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify({
                    frameBufferLength: res.frameBuffer.byteLength,
                    isLastFrame: res.isLastFrame,
                }),
            });
            moduleHelper.send('_OnRecorderFrameRecordedCallback', resStr);
        };
        obj.onFrameRecorded(callback);
    },
    M233_OnRecorderInterruptionBegin(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderInterruptionBeginCallback', resStr);
        };
        obj.onInterruptionBegin(callback);
    },
    M233_OnRecorderInterruptionEnd(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderInterruptionEndCallback', resStr);
        };
        obj.onInterruptionEnd(callback);
    },
    M233_OnRecorderPause(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderPauseCallback', resStr);
        };
        obj.onPause(callback);
    },
    M233_OnRecorderResume(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderResumeCallback', resStr);
        };
        obj.onResume(callback);
    },
    M233_OnRecorderStart(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderStartCallback', resStr);
        };
        obj.onStart(callback);
    },
    M233_OnRecorderStop(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('_OnRecorderStopCallback', resStr);
        };
        obj.onStop(callback);
    },
    M233_RecorderPause(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.pause();
    },
    M233_RecorderResume(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.resume();
    },
    M233_RecorderStart(id, option) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const conf = formatJsonStr(option);
        obj.start(conf);
    },
    M233_RecorderStop(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.stop();
    },
};
