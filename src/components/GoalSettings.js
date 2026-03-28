import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { COLORS } from '../utils/constants';
import { normalizeGoalToMl } from '../utils/format';

const GoalSettings = ({ currentGoalMl, onSaveGoal }) => {
  const [unit, setUnit] = useState(currentGoalMl >= 1000 ? 'L' : 'ML');
  const [value, setValue] = useState(() => {
    if (currentGoalMl >= 1000) {
      return String(currentGoalMl / 1000);
    }

    return String(currentGoalMl);
  });
  const [error, setError] = useState('');

  const helperText = useMemo(() => {
    return unit === 'L' ? 'Example: 2.5 L' : 'Example: 2200 ml';
  }, [unit]);

  const handleSave = () => {
    const goalMl = normalizeGoalToMl(value, unit);

    if (!goalMl) {
      setError('Enter a valid positive number.');
      return;
    }

    setError('');
    onSaveGoal(goalMl);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Daily Goal</Text>

      <View style={styles.unitRow}>
        {['ML', 'L'].map((option) => (
          <Pressable
            key={option}
            style={[styles.unitButton, unit === option && styles.unitButtonActive]}
            onPress={() => setUnit(option)}
          >
            <Text style={styles.unitText}>{option}</Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        style={styles.input}
        value={value}
        keyboardType="decimal-pad"
        onChangeText={setValue}
        placeholder={unit === 'L' ? '2.5' : '2200'}
        placeholderTextColor={COLORS.muted}
      />

      <Text style={styles.helper}>{helperText}</Text>
      {!!error && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save Goal</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
  },
  label: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  unitRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  unitButton: {
    flex: 1,
    backgroundColor: COLORS.progressTrack,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: COLORS.button,
  },
  unitText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },
  input: {
    backgroundColor: COLORS.background,
    color: COLORS.text,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  helper: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 8,
  },
  error: {
    color: '#FF6B6B',
    marginTop: 8,
    fontSize: 12,
  },
  saveButton: {
    marginTop: 16,
    backgroundColor: COLORS.button,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
});

export default GoalSettings;