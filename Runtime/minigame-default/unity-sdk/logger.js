let logger;
export default {
    M233LogManagerDebug(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.debug(str);
    },
    M233LogManagerInfo(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.info(str);
    },
    M233LogManagerLog(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.log(str);
    },
    M233LogManagerWarn(str) {
        if (!logger) {
            logger = tj.getLogManager({ level: 0 });
        }
        logger.warn(str);
    },
};
