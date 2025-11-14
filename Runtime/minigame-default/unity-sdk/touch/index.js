import { formatTouchEvent, convertOnTouchStartListenerResultToPointer } from '../utils';
let tjOnTouchCancelCallback;
let tjOnTouchEndCallback;
let tjOnTouchMoveCallback;
let tjOnTouchStartCallback;
function handleTouchEvent(res, callback) {
    const dataPtr = convertOnTouchStartListenerResultToPointer({
        touches: res.touches.map(v => formatTouchEvent(v, res.type)),
        changedTouches: res.changedTouches.map(v => formatTouchEvent(v, res.type, 1)),
        timeStamp: parseInt(res.timeStamp.toString(), 10),
    });
    GameGlobal.Module.dynCall_viii(callback, dataPtr, res.touches.length, res.changedTouches.length);
    GameGlobal.Module._free(dataPtr);
}
const OnTouchCancel = (res) => {
    handleTouchEvent(res, tjOnTouchCancelCallback);
};
const OnTouchEnd = (res) => {
    handleTouchEvent(res, tjOnTouchEndCallback);
};
const OnTouchMove = (res) => {
    handleTouchEvent(res, tjOnTouchMoveCallback);
};
const OnTouchStart = (res) => {
    handleTouchEvent(res, tjOnTouchStartCallback);
};
function ESS_OnTouchCancel() {
    tj.onTouchCancel(OnTouchCancel);
}
function ESS_OffTouchCancel() {
    tj.offTouchCancel(OnTouchCancel);
}
function ESS_OnTouchEnd() {
    tj.onTouchEnd(OnTouchEnd);
}
function ESS_OffTouchEnd() {
    tj.offTouchEnd(OnTouchEnd);
}
function ESS_OnTouchMove() {
    tj.onTouchMove(OnTouchMove);
}
function ESS_OffTouchMove() {
    tj.offTouchMove(OnTouchMove);
}
function ESS_OnTouchStart() {
    tj.onTouchStart(OnTouchStart);
}
function ESS_OffTouchStart() {
    tj.offTouchStart(OnTouchStart);
}
function ESS_RegisterOnTouchCancelCallback(callback) {
    tjOnTouchCancelCallback = callback;
}
function ESS_RegisterOnTouchEndCallback(callback) {
    tjOnTouchEndCallback = callback;
}
function ESS_RegisterOnTouchMoveCallback(callback) {
    tjOnTouchMoveCallback = callback;
}
function ESS_RegisterOnTouchStartCallback(callback) {
    tjOnTouchStartCallback = callback;
}
export default {
    ESS_OnTouchCancel,
    ESS_OffTouchCancel,
    ESS_OnTouchEnd,
    ESS_OffTouchEnd,
    ESS_OnTouchMove,
    ESS_OffTouchMove,
    ESS_OnTouchStart,
    ESS_OffTouchStart,
    ESS_RegisterOnTouchCancelCallback,
    ESS_RegisterOnTouchEndCallback,
    ESS_RegisterOnTouchMoveCallback,
    ESS_RegisterOnTouchStartCallback,
};
