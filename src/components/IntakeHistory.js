import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../utils/constants';

const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const IntakeHistory = ({ entries, onRemove }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Last Entries (24h)</Text>

      {entries.length === 0 ? (
        <Text style={styles.emptyText}>No entries yet.</Text>
      ) : (
        entries
          .slice()
          .reverse()
          .map((entry) => (
            <View key={entry.id} style={styles.row}>
              <Text style={styles.rowText}>{`+${entry.amount} ml at ${formatTime(entry.timestamp)}`}</Text>
              <Pressable style={styles.removeButton} onPress={() => onRemove(entry.id)}>
                <Text style={styles.removeText}>Exclude</Text>
              </Pressable>
            </View>
          ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 14,
    backgroundColor: COLORS.progressTrack,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  title: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  rowText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
  },
  removeButton: {
    backgroundColor: '#C94F4F',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  removeText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
});

export default IntakeHistory;