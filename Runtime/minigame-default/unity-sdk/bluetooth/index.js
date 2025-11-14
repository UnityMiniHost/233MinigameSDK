import { convertDataToPointer } from '../utils';
let tjOnBLECharacteristicValueChangeCallback;
const OnBLECharacteristicValueChange = (res) => {
    const deviceIdPtr = convertDataToPointer(res.deviceId);
    const serviceIdPtr = convertDataToPointer(res.serviceId);
    const characteristicIdPtr = convertDataToPointer(res.characteristicId);
    const valuePtr = convertDataToPointer(res.value);
    GameGlobal.Module.dynCall_viiiii(tjOnBLECharacteristicValueChangeCallback, deviceIdPtr, serviceIdPtr, characteristicIdPtr, valuePtr, res.value.byteLength);
    GameGlobal.Module._free(deviceIdPtr);
    GameGlobal.Module._free(serviceIdPtr);
    GameGlobal.Module._free(characteristicIdPtr);
    GameGlobal.Module._free(valuePtr);
};
function ESS_OnBLECharacteristicValueChange() {
    tj.onBLECharacteristicValueChange(OnBLECharacteristicValueChange);
}
function ESS_OffBLECharacteristicValueChange() {
    tj.offBLECharacteristicValueChange();
}
function ESS_RegisterOnBLECharacteristicValueChangeCallback(callback) {
    tjOnBLECharacteristicValueChangeCallback = callback;
}
export default {
    ESS_OnBLECharacteristicValueChange,
    ESS_OffBLECharacteristicValueChange,
    ESS_RegisterOnBLECharacteristicValueChangeCallback,
};
