import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface QuestionProgressProps {
  current: number;
  total: number;
}

export default function QuestionProgress({ current, total }: QuestionProgressProps) {
  const progress = (current / total) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${progress}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  barBackground: {
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: 10,
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },
});
