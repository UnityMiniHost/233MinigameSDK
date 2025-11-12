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
    ESSCreateGameClubButton(conf) {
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
    ESSGameClubButtonDestroy(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.destroy();
        if (gameClubButtonList) {
            delete gameClubButtonList[id];
        }
    },
    ESSGameClubButtonHide(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.hide();
    },
    ESSGameClubButtonShow(id) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.show();
    },
    ESSGameClubButtonAddListener(id, key) {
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
    ESSGameClubButtonRemoveListener(id, key) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key]();
    },
    
    ESSGameClubButtonSetProperty(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj[key] = value;
    },
    
    ESSGameClubStyleChangeInt(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.style[key] = value;
    },
    
    ESSGameClubStyleChangeStr(id, key, value) {
        const obj = getObject(id);
        if (!obj) {
            return;
        }
        obj.style[key] = value;
    },
};
