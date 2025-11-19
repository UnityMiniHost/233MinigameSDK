import response from './response';
import { formatJsonStr } from './utils';
const CloudIDObject = {};
function fixM233CallFunctionData(data) {
    
    for (const key in data) {
        if (typeof data[key] === 'object') {
            fixM233CallFunctionData(data[key]);
        }
        else if (typeof data[key] === 'string' && CloudIDObject[data[key]]) {
            data[key] = CloudIDObject[data[key]];
        }
    }
}
export default {
    M233CallFunctionInit(conf) {
        const config = formatJsonStr(conf);
        tj.cloud.init(config);
    },
    M233CallFunction(name, data, conf, s, f, c) {
        const d = JSON.parse(data);
        fixM233CallFunctionData(d);
        tj.cloud.callFunction({
            name,
            data: d,
            config: conf === '' ? null : JSON.parse(conf),
            ...response.handlecloudCallFunction(s, f, c),
        });
    },
    M233CloudID(cloudId) {
        
        const res = tj.cloud.CloudID(cloudId);
        const r = JSON.stringify(res);
        CloudIDObject[r] = res;
        return r;
    },
};
