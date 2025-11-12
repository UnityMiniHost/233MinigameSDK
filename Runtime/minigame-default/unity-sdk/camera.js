import moduleHelper from './module-helper';
import { formatJsonStr, cacheArrayBuffer, getListObject } from './utils';
const cameraList = {};
const getObject = getListObject(cameraList, 'camera');
export default {
    ESSCameraCreateCamera(conf, callbackId) {
        const obj = tj.createCamera({
            ...formatJsonStr(conf),
            success(res) {
                moduleHelper.send('CameraCreateCallback', JSON.stringify({
                    callbackId,
                    type: 'success',
                    res: JSON.stringify(res),
                }));
            },
            fail(res) {
                moduleHelper.send('CameraCreateCallback', JSON.stringify({
                    callbackId,
                    type: 'fail',
                    res: JSON.stringify(res),
                }));
            },
            complete(res) {
                moduleHelper.send('CameraCreateCallback', JSON.stringify({
                    callbackId,
                    type: 'complete',
                    res: JSON.stringify(res),
                }));
            },
        });
        cameraList[callbackId] = obj;
    },
    ESSCameraCloseFrameChange(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.closeFrameChange();
    },
    ESSCameraDestroy(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.destroy();
    },
    ESSCameraListenFrameChange(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.listenFrameChange();
    },
    ESSCameraOnAuthCancel(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('CameraOnAuthCancelCallback', resStr);
        };
        obj.onAuthCancel(callback);
    },
    ESSCameraOnCameraFrame(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            cacheArrayBuffer(id, res.data);
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify({
                    width: res.width,
                    height: res.height,
                }),
            });
            moduleHelper.send('CameraOnCameraFrameCallback', resStr);
        };
        obj.onCameraFrame(callback);
    },
    ESSCameraOnStop(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        const callback = (res) => {
            const resStr = JSON.stringify({
                callbackId: id,
                res: JSON.stringify(res),
            });
            moduleHelper.send('CameraOnStopCallback', resStr);
        };
        obj.onStop(callback);
    },
};
