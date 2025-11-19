import moduleHelper from './module-helper';
import { formatJsonStr, getListObject, uid } from './utils';
const gameClubButtonList = {};
const typeEnum = {
    0: 'text',
    1: 'image',
};
const iconEnum = {
    0: 'green',
    1: 'white',
    2: 'dark',
    3: 'light',
};
const getObject = getListObject(gameClubButtonList, 'gameClubButton');
export default {
    M233CreateGameClubButton(conf) {
        const config = formatJsonStr(conf);
        
        config.style = JSON.parse(config.styleRaw);
        if (config.style.fontSize === 0) {
            
            config.style.fontSize = undefined;
        }
        
        config.type = typeEnum[config.type];
        
        config.icon = iconEnum[config.icon];
        const id = uid();
        gameClubButtonList[id] = tj.createGameClubButton(config);
        return id;
    },
    M233GameClubButtonDestroy(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.destroy();
        if (gameClubButtonList) {
            delete gameClubButtonList[id];
        }
    },
    M233GameClubButtonHide(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.hide();
    },
    M233GameClubButtonShow(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.show();
    },
    M233GameClubButtonAddListener(id, key) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key](() => {
            moduleHelper.send('OnGameClubButtonCallback', JSON.stringify({
                callbackId: id,
                errMsg: key,
            }));
        });
    },
    M233GameClubButtonRemoveListener(id, key) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key]();
    },
    
    M233GameClubButtonSetProperty(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key] = value;
    },
    
    M233GameClubStyleChangeInt(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.style[key] = value;
    },
    
    M233GameClubStyleChangeStr(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.style[key] = value;
    },
};
