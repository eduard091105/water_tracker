import { NativeModules, Platform } from 'react-native';

const nativeModule = NativeModules.WaterWidgetModule;

const isAvailable = Platform.OS === 'android' && !!nativeModule;

export const syncWidgetState = async (state) => {
  if (!isAvailable) {
    return;
  }

  const payload = {
    goalMl: Number(state.goalMl) || 0,
    consumedMl: Number(state.consumedMl) || 0,
    lastIncrementMl: Number(state.lastIncrementMl) || 200,
    lastUpdatedDate: String(state.lastUpdatedDate || ''),
  };

  nativeModule.syncState(
    payload.goalMl,
    payload.consumedMl,
    payload.lastIncrementMl,
    payload.lastUpdatedDate,
  );
};

export const readWidgetState = async () => {
  if (!isAvailable) {
    return null;
  }

  try {
    return await nativeModule.getState();
  } catch (_error) {
    return null;
  }
};
