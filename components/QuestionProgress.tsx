import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function QuestionProgress({ current, total }) {
  const progress = (current / total) * 100;

  return (
    <View style={styles.container}>
      {/* Visual Progress Bar */}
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
  progressText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    textAlign: 'center',
  },
  barBackground: {
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: 10,
    backgroundColor: '#007AFF',
    borderRadius: 6,
  },
});
