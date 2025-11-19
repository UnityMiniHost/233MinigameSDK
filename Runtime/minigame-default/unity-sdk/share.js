import moduleHelper from './module-helper';
import { formatJsonStr } from './utils';
let shareResolve;
export default {
    M233ShareAppMessage(conf) {
        tj.shareAppMessage({
            ...formatJsonStr(conf),
        });
    },
    M233OnShareAppMessage(conf, isPromise) {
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
    M233OnShareAppMessageResolve(conf) {
        if (shareResolve) {
            shareResolve(formatJsonStr(conf));
        }
    },
};
tj.showShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
});
