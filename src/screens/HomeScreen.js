import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import AddWaterButtons from '../components/AddWaterButtons';
import IntakeHistory from '../components/IntakeHistory';
import WaterProgress from '../components/WaterProgress';
import { COLORS } from '../utils/constants';
import { formatGoal } from '../utils/format';

const HomeScreen = ({
  consumedMl,
  goalMl,
  quickAddOptionsMl,
  intakeHistory,
  onAddWater,
  onCreateQuickButton,
  onRemoveQuickButton,
  onRemoveHistoryEntry,
  onReset,
  onOpenSettings,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>WaterTracker</Text>

      <View style={styles.card}>
        <Text style={styles.value}>{`${consumedMl} ml`}</Text>
        <Text style={styles.subtitle}>{`Goal: ${formatGoal(goalMl)}`}</Text>

        <WaterProgress consumedMl={consumedMl} goalMl={goalMl} />

        <AddWaterButtons
          quickOptions={quickAddOptionsMl}
          onAdd={onAddWater}
          onCreateQuickButton={onCreateQuickButton}
          onRemoveQuickButton={onRemoveQuickButton}
        />

        <IntakeHistory entries={intakeHistory} onRemove={onRemoveHistoryEntry} />

        <View style={styles.actionRow}>
          <Pressable style={styles.secondaryButton} onPress={onReset}>
            <Text style={styles.secondaryText}>Reset</Text>
          </Pressable>
          <Pressable style={styles.primaryButton} onPress={onOpenSettings}>
            <Text style={styles.primaryText}>Settings</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 18,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 18,
  },
  value: {
    color: COLORS.text,
    fontSize: 40,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 16,
    marginTop: 6,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 14,
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: COLORS.progressTrack,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: COLORS.button,
  },
  secondaryText: {
    color: COLORS.text,
    fontWeight: '600',
  },
  primaryText: {
    color: COLORS.text,
    fontWeight: '700',
  },
});

export default HomeScreen;