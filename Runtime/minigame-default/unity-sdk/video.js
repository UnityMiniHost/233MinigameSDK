import moduleHelper from './module-helper';
import { formatJsonStr, getListObject, uid } from './utils';
const videoList = {};
const getObject = getListObject(videoList, 'video');
export default {
    M233CreateVideo(conf) {
        const id = uid();
        const params = formatJsonStr(conf);
        
        if (params.underGameView) {
            GameGlobal.enableTransparentCanvas = true;
        }
        videoList[id] = tj.createVideo(params);
        return id;
    },
    M233VideoSetProperty(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        if (key === 'x' || key === 'y' || key === 'width' || key === 'height') {
            obj[key] = +value;
        }
        else if (key === 'src' || key === 'poster') {
            obj[key] = value;
        }
    },
    M233VideoPlay(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.play();
    },
    M233VideoAddListener(id, key) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key]((e) => {
            moduleHelper.send('OnVideoCallback', JSON.stringify({
                callbackId: id,
                errMsg: key,
                position: e && e.position,
                buffered: e && e.buffered,
                duration: e && e.duration,
            }));
            if (key === 'onError') {
                GameGlobal.enableTransparentCanvas = false;
                console.error(e);
            }
        });
    },
    M233VideoDestroy(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.destroy();
        GameGlobal.enableTransparentCanvas = false;
    },
    M233VideoExitFullScreen(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.exitFullScreen();
    },
    M233VideoPause(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.pause();
    },
    M233VideoRequestFullScreen(id, direction) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.requestFullScreen(direction);
    },
    M233VideoSeek(id, time) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.seek(time);
    },
    M233VideoStop(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.stop();
    },
    M233VideoRemoveListener(id, key) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key]();
    },
};
