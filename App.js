import React, { useEffect, useMemo, useState } from 'react';
import { AppState, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { getDefaultWaterState, loadWaterState, saveWaterState } from './src/storage/waterStorage';
import { readWidgetState, syncWidgetState } from './src/storage/widgetSync';
import { COLORS, INTAKE_HISTORY_WINDOW_MS } from './src/utils/constants';
import { getTodayKey } from './src/utils/date';

const pruneHistory = (entries, now = Date.now()) =>
  entries.filter((entry) => now - entry.timestamp < INTAKE_HISTORY_WINDOW_MS);

const App = () => {
  const [screen, setScreen] = useState('home');
  const [goalMl, setGoalMl] = useState(getDefaultWaterState().goalMl);
  const [consumedMl, setConsumedMl] = useState(getDefaultWaterState().consumedMl);
  const [quickAddOptionsMl, setQuickAddOptionsMl] = useState(getDefaultWaterState().quickAddOptionsMl);
  const [lastIncrementMl, setLastIncrementMl] = useState(getDefaultWaterState().lastIncrementMl);
  const [lastUpdatedDate, setLastUpdatedDate] = useState(getDefaultWaterState().lastUpdatedDate);
  const [intakeHistory, setIntakeHistory] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrate = async () => {
      const localState = await loadWaterState();
      setGoalMl(localState.goalMl);
      setConsumedMl(localState.consumedMl);
      setQuickAddOptionsMl(localState.quickAddOptionsMl);
      setLastIncrementMl(localState.lastIncrementMl ?? 200);
      setLastUpdatedDate(localState.lastUpdatedDate);
      setHydrated(true);

      // Hydrate from local storage first for faster startup, then reconcile widget state.
      const nativeState = await readWidgetState();
      if (!nativeState) {
        return;
      }

      const nativeDate = nativeState.lastUpdatedDate || getTodayKey();
      setGoalMl((prev) => (prev === nativeState.goalMl ? prev : nativeState.goalMl));
      setConsumedMl((prev) => (prev === nativeState.consumedMl ? prev : nativeState.consumedMl));
      setLastIncrementMl((prev) => {
        const next = nativeState.lastIncrementMl || 200;
        return prev === next ? prev : next;
      });
      setLastUpdatedDate((prev) => (prev === nativeDate ? prev : nativeDate));
    };

    hydrate();
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    // History is intentionally not persisted to local storage.
    saveWaterState({ goalMl, consumedMl, quickAddOptionsMl, lastIncrementMl, lastUpdatedDate });
    syncWidgetState({ goalMl, consumedMl, lastIncrementMl, lastUpdatedDate });
  }, [goalMl, consumedMl, quickAddOptionsMl, lastIncrementMl, lastUpdatedDate, hydrated]);

  // Ensure reset happens if the app stays open through midnight and prune 24h history.
  useEffect(() => {
    const intervalId = setInterval(() => {
      const today = getTodayKey();
      setIntakeHistory((previous) => pruneHistory(previous));

      if (today !== lastUpdatedDate) {
        setConsumedMl(0);
        setLastUpdatedDate(today);
        setIntakeHistory([]);
      }
    }, 60000);

    return () => clearInterval(intervalId);
  }, [lastUpdatedDate]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const subscription = AppState.addEventListener('change', async (status) => {
      if (status !== 'active') {
        return;
      }

      setIntakeHistory((previous) => pruneHistory(previous));

      const nativeState = await readWidgetState();
      if (!nativeState) {
        return;
      }

      const nativeDate = nativeState.lastUpdatedDate || getTodayKey();
      setGoalMl((prev) => (prev === nativeState.goalMl ? prev : nativeState.goalMl));
      setConsumedMl((prev) => (prev === nativeState.consumedMl ? prev : nativeState.consumedMl));
      setLastIncrementMl((prev) => {
        const next = nativeState.lastIncrementMl || 200;
        return prev === next ? prev : next;
      });
      setLastUpdatedDate((prev) => (prev === nativeDate ? prev : nativeDate));
    });

    return () => subscription.remove();
  }, [hydrated]);

  const handlers = useMemo(
    () => ({
      onAddWater: (amount) => {
        setConsumedMl((prev) => prev + amount);
        setLastIncrementMl(amount);
        setLastUpdatedDate(getTodayKey());
        setIntakeHistory((previous) => {
          const next = [
            ...pruneHistory(previous),
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              amount,
              timestamp: Date.now(),
            },
          ];

          return next.slice(-30);
        });
      },
      onRemoveHistoryEntry: (entryId) => {
        setIntakeHistory((previous) => {
          const fresh = pruneHistory(previous);
          const target = fresh.find((entry) => entry.id === entryId);

          if (!target) {
            return fresh;
          }

          setConsumedMl((current) => Math.max(0, current - target.amount));
          return fresh.filter((entry) => entry.id !== entryId);
        });
      },
      onReset: () => {
        setConsumedMl(0);
        setLastUpdatedDate(getTodayKey());
        setIntakeHistory([]);
      },
      onSaveGoal: (newGoalMl) => {
        setGoalMl(newGoalMl);
      },
      onCreateQuickButton: (amount) => {
        setQuickAddOptionsMl((previous) => {
          const next = [...new Set([...previous, amount])].sort((a, b) => a - b);
          return next.slice(0, 8);
        });
      },
      onRemoveQuickButton: (amount) => {
        setQuickAddOptionsMl((previous) => previous.filter((value) => value !== amount));
      },
    }),
    []
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.root}>
        {screen === 'home' ? (
          <HomeScreen
            consumedMl={consumedMl}
            goalMl={goalMl}
            quickAddOptionsMl={quickAddOptionsMl}
            intakeHistory={intakeHistory}
            onAddWater={handlers.onAddWater}
            onCreateQuickButton={handlers.onCreateQuickButton}
            onRemoveQuickButton={handlers.onRemoveQuickButton}
            onRemoveHistoryEntry={handlers.onRemoveHistoryEntry}
            onReset={handlers.onReset}
            onOpenSettings={() => setScreen('settings')}
          />
        ) : (
          <SettingsScreen
            goalMl={goalMl}
            onSaveGoal={handlers.onSaveGoal}
            onBack={() => setScreen('home')}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  root: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.background,
  },
});

export default App;