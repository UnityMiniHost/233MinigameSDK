let logger;
export default {
    ESSLogManagerDebug(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.debug(str);
    },
    ESSLogManagerInfo(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.info(str);
    },
    ESSLogManagerLog(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.log(str);
    },
    ESSLogManagerWarn(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.warn(str);
    },
};
