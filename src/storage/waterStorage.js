import AsyncStorage from '@react-native-async-storage/async-storage';

import { DEFAULT_GOAL_ML, DEFAULT_QUICK_ADD_OPTIONS_ML } from '../utils/constants';
import { getTodayKey } from '../utils/date';

const STORAGE_KEY = 'water_tracker_state_v1';

const defaultState = {
  goalMl: DEFAULT_GOAL_ML,
  consumedMl: 0,
  quickAddOptionsMl: DEFAULT_QUICK_ADD_OPTIONS_ML,
  lastIncrementMl: 200,
  lastUpdatedDate: getTodayKey(),
};

const resetIfDateChanged = (state) => {
  const today = getTodayKey();

  if (state.lastUpdatedDate !== today) {
    return {
      ...state,
      consumedMl: 0,
      lastUpdatedDate: today,
    };
  }

  return state;
};

const normalizeQuickOptions = (options) => {
  if (!Array.isArray(options)) {
    return DEFAULT_QUICK_ADD_OPTIONS_ML;
  }

  const normalized = [...new Set(options.map(Number))]
    .filter((value) => Number.isFinite(value) && value > 0)
    .sort((a, b) => a - b)
    .slice(0, 8);

  return normalized.length > 0 ? normalized : DEFAULT_QUICK_ADD_OPTIONS_ML;
};

export const loadWaterState = async () => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return defaultState;
    }

    const parsed = JSON.parse(raw);
    const merged = {
      ...defaultState,
      ...parsed,
    };
    merged.quickAddOptionsMl = normalizeQuickOptions(merged.quickAddOptionsMl);

    return resetIfDateChanged(merged);
  } catch (error) {
    return defaultState;
  }
};

export const saveWaterState = async (state) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // Ignore write errors to keep the UI responsive.
  }
};

export const getDefaultWaterState = () => defaultState;
