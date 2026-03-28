import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { COLORS } from '../utils/constants';

const AddWaterButtons = ({ quickOptions, onAdd, onCreateQuickButton, onRemoveQuickButton }) => {
  const [customAmount, setCustomAmount] = useState('');

  const parseAmount = () => {
    const value = Number(customAmount);
    if (!Number.isFinite(value) || value <= 0) {
      return null;
    }

    return Math.round(value);
  };

  const handleAddCustom = () => {
    const amount = parseAmount();
    if (!amount) {
      return;
    }

    onAdd(amount);
    setCustomAmount('');
  };

  const handleCreateQuickButton = () => {
    const amount = parseAmount();
    if (!amount) {
      return;
    }

    onCreateQuickButton(amount);
    setCustomAmount('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Quick Add</Text>
      <View style={styles.quickWrap}>
        {quickOptions.length === 0 && <Text style={styles.emptyText}>No quick buttons yet.</Text>}
        {quickOptions.map((amount) => (
          <View key={amount} style={styles.quickButtonContainer}>
            <Pressable style={styles.quickButton} onPress={() => onAdd(amount)}>
              <Text style={styles.quickButtonText}>{`+${amount} ml`}</Text>
            </Pressable>
            <Pressable style={styles.deleteQuickButton} onPress={() => onRemoveQuickButton(amount)}>
              <Text style={styles.deleteQuickButtonText}>x</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Custom Amount</Text>
      <View style={styles.customRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter ml"
          placeholderTextColor={COLORS.muted}
          keyboardType="number-pad"
          value={customAmount}
          onChangeText={setCustomAmount}
        />
        <Pressable style={styles.addButton} onPress={handleAddCustom}>
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>

      <Pressable style={styles.createButton} onPress={handleCreateQuickButton}>
        <Text style={styles.buttonText}>Create Quick Button</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 12,
  },
  sectionTitle: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  quickWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
  },
  quickButton: {
    backgroundColor: COLORS.button,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  quickButtonText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },
  quickButtonContainer: {
    position: 'relative',
  },
  deleteQuickButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.progressTrack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteQuickButtonText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  customRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    color: COLORS.text,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
  },
  addButton: {
    backgroundColor: COLORS.button,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    justifyContent: 'center',
  },
  createButton: {
    backgroundColor: COLORS.button,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },
});

export default AddWaterButtons;
