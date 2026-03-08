import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

export default function StreakCounter({ currentStreak, longestStreak }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation for active streak
  useEffect(() => {
    if (currentStreak > 0) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, { toValue: 1.1, duration: 800, useNativeDriver: true }),
          Animated.timing(scaleAnim, { toValue: 1, duration: 800, useNativeDriver: true })
        ])
      ).start();
    }
  }, [currentStreak]);

  const isActive = currentStreak > 0;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Current Streak */}
        <View style={styles.streakBox}>
           <Animated.Text style={[styles.flameIcon, { transform: [{ scale: isActive ? scaleAnim : 1 }] }]}>
             {isActive ? '🔥' : '❄️'}
           </Animated.Text>
           <View>
             <Text style={styles.number}>{currentStreak}</Text>
             <Text style={styles.label}>Day Streak</Text>
           </View>
        </View>
        
        <View style={styles.divider} />

        {/* Longest Streak */}
        <View style={styles.streakBox}>
           <Text style={styles.trophyIcon}>🏆</Text>
           <View>
             <Text style={styles.number}>{longestStreak}</Text>
             <Text style={styles.label}>Best Streak</Text>
           </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#111', borderRadius: 16, padding: 20, marginHorizontal: 20, elevation: 4, shadowColor: '#000', shadowOffset: {width:0, height:4}, shadowOpacity: 0.2, shadowRadius: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  streakBox: { flexDirection: 'row', alignItems: 'center' },
  flameIcon: { fontSize: 36, marginRight: 12 },
  trophyIcon: { fontSize: 36, marginRight: 12 },
  number: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  label: { fontSize: 12, color: '#AAA', textTransform: 'uppercase', letterSpacing: 1 },
  divider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.2)' }
});
