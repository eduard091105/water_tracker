import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import GoalSettings from '../components/GoalSettings';
import { COLORS } from '../utils/constants';
import { formatGoal } from '../utils/format';

const SettingsScreen = ({ goalMl, onSaveGoal, onBack }) => {
  const handleSaveGoal = (newGoalMl) => {
    onSaveGoal(newGoalMl);
    onBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.currentGoal}>{`Current goal: ${formatGoal(goalMl)}`}</Text>

      <GoalSettings currentGoalMl={goalMl} onSaveGoal={handleSaveGoal} />

      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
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
    fontSize: 30,
    fontWeight: '700',
  },
  currentGoal: {
    color: COLORS.muted,
    fontSize: 16,
    marginTop: 8,
    marginBottom: 14,
  },
  backButton: {
    marginTop: 14,
    backgroundColor: COLORS.button,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  backText: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 16,
  },
});

export default SettingsScreen;
