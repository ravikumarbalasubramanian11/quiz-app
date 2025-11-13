import React, { useEffect, useState, useRef } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface QuestionTimerProps {
  onTimeUpdate: (time: number) => void;
  resetKey: number | string;
  isRunning: boolean;
}

/**
 * QuestionTimer
 *
 * A simple timer that counts up in seconds.
 * - It resets every time the question changes (via resetKey).
 * - It pauses/resumes based on isRunning.
 * - It reports the current time back to the parent screen.
 */

export default function QuestionTimer({ onTimeUpdate, resetKey, isRunning }: QuestionTimerProps) {
  const [seconds, setSeconds] = useState<number>(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 🔄 Reset timer when question changes
  useEffect(() => {
    setSeconds(0);
  }, [resetKey]);

  // Timer logic with safe updates
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          const newTime = prev + 1;
          // SAFE: update parent only if not rendering
          if (typeof onTimeUpdate === 'function') {
            requestAnimationFrame(() => onTimeUpdate(newTime));
          }
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>⏱ {seconds}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
  },
});
