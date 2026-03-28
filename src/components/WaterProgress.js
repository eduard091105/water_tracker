import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../utils/constants';

const WaterProgress = ({ consumedMl, goalMl }) => {
  const percentage = goalMl > 0 ? Math.min(consumedMl / goalMl, 1) : 0;
  const animated = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animated, {
      toValue: percentage,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [animated, percentage]);

  const widthInterpolate = animated.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { width: widthInterpolate }]} />
      </View>
      <Text style={styles.label}>{Math.round(percentage * 100)}% of goal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
    marginBottom: 14,
  },
  progressTrack: {
    width: '100%',
    height: 16,
    borderRadius: 999,
    backgroundColor: COLORS.progressTrack,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.success,
    borderRadius: 999,
  },
  label: {
    marginTop: 10,
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'right',
  },
});

export default WaterProgress;