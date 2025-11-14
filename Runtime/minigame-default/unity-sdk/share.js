import moduleHelper from './module-helper';
import { formatJsonStr } from './utils';
let shareResolve;
export default {
    ESSShareAppMessage(conf) {
        tj.shareAppMessage({
            ...formatJsonStr(conf),
        });
    },
    ESSOnShareAppMessage(conf, isPromise) {
        tj.onShareAppMessage(() => ({
            ...formatJsonStr(conf),
            promise: isPromise
                ? new Promise((resolve) => {
                    shareResolve = resolve;
                    moduleHelper.send('OnShareAppMessageCallback');
                })
                : null,
        }));
    },
    ESSOnShareAppMessageResolve(conf) {
        if (shareResolve) {
            shareResolve(formatJsonStr(conf));
        }
    },
};
tj.showShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
});
