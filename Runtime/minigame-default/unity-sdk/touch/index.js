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
function M233_OnTouchCancel() {
    tj.onTouchCancel(OnTouchCancel);
}
function M233_OffTouchCancel() {
    tj.offTouchCancel(OnTouchCancel);
}
function M233_OnTouchEnd() {
    tj.onTouchEnd(OnTouchEnd);
}
function M233_OffTouchEnd() {
    tj.offTouchEnd(OnTouchEnd);
}
function M233_OnTouchMove() {
    tj.onTouchMove(OnTouchMove);
}
function M233_OffTouchMove() {
    tj.offTouchMove(OnTouchMove);
}
function M233_OnTouchStart() {
    tj.onTouchStart(OnTouchStart);
}
function M233_OffTouchStart() {
    tj.offTouchStart(OnTouchStart);
}
function M233_RegisterOnTouchCancelCallback(callback) {
    tjOnTouchCancelCallback = callback;
}
function M233_RegisterOnTouchEndCallback(callback) {
    tjOnTouchEndCallback = callback;
}
function M233_RegisterOnTouchMoveCallback(callback) {
    tjOnTouchMoveCallback = callback;
}
function M233_RegisterOnTouchStartCallback(callback) {
    tjOnTouchStartCallback = callback;
}
export default {
    M233_OnTouchCancel,
    M233_OffTouchCancel,
    M233_OnTouchEnd,
    M233_OffTouchEnd,
    M233_OnTouchMove,
    M233_OffTouchMove,
    M233_OnTouchStart,
    M233_OffTouchStart,
    M233_RegisterOnTouchCancelCallback,
    M233_RegisterOnTouchEndCallback,
    M233_RegisterOnTouchMoveCallback,
    M233_RegisterOnTouchStartCallback,
};
