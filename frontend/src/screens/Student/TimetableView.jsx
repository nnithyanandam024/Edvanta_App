import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';

const HOURS = Array.from({ length: 12 }, (_, i) => i + 7);
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function TimetableView() {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState(Math.max(0, new Date().getDay() - 1));

  const testClassId = '654321098765432109876543';

  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/timetable/${testClassId}`);
      if (res.data?.success) {
        setTimetable(res.data.data);
      }
    } catch (err) {
      console.error('Fetch timetable error', err);
    }
    setLoading(false);
  };

  const getDaySchedule = () => {
    return timetable.filter(t => t.dayOfWeek === selectedDayIndex).sort((a,b) => a.slotIndex - b.slotIndex);
  };

  const daySchedule = getDaySchedule();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Class Timetable</Text>
      
      {/* Horizontal Week Strip */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekStrip}>
        {DAYS.map((day, idx) => (
          <TouchableOpacity 
            key={idx} 
            onPress={() => setSelectedDayIndex(idx)}
            style={[styles.dayKnob, selectedDayIndex === idx && styles.dayKnobActive]}
          >
            <Text style={[styles.dayKnobText, selectedDayIndex === idx && styles.dayKnobTextActive]}>{day}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Daily Cards */}
      {loading ? <ActivityIndicator size="large" color="#FFF" style={{marginTop:50}} /> : (
        <ScrollView style={styles.list}>
          {HOURS.map((hour, hIdx) => {
            const slot = daySchedule.find(s => s.slotIndex === hIdx);
            const timeStr = `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`;
            
            if (slot) {
              const colorBar = '#' + Math.floor(Math.abs(Math.sin(slot.subjectName.length) * 16777215)).toString(16).padEnd(6, '0');
              return (
                <View key={hIdx} style={styles.card}>
                  <View style={[styles.colorLeft, {backgroundColor: colorBar}]} />
                  <View style={styles.cardContent}>
                    <Text style={styles.timeLabel}>{timeStr}</Text>
                    <Text style={styles.subjectTitle}>{slot.subjectName}</Text>
                    <Text style={styles.cardMeta}>Room {slot.roomNumber}</Text>
                  </View>
                </View>
              );
            } else {
              if(hIdx >= 2 && hIdx <= 8) {
                // Free period representation roughly between 9 AM and 3 PM blanks
                return (
                  <View key={hIdx} style={[styles.card, styles.freeCard]}>
                    <View style={styles.cardContent}>
                      <Text style={styles.timeLabel}>{timeStr}</Text>
                      <Text style={styles.freeTitle}>Free Period</Text>
                      <TouchableOpacity style={styles.freeCta}>
                        <Text style={styles.freeCtaText}>Find an Activity →</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              }
              return null;
            }
          })}
          <View style={{height: 40}} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  header: { color: '#FFF', fontSize: 24, padding: 20, fontWeight: 'bold' },
  weekStrip: { paddingHorizontal: 10, flexGrow: 0, height: 60, marginBottom: 10 },
  dayKnob: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, marginHorizontal: 5, backgroundColor: '#1A1A1A', height: 40, justifyContent: 'center' },
  dayKnobActive: { backgroundColor: '#FFF' },
  dayKnobText: { color: '#888', fontWeight: 'bold' },
  dayKnobTextActive: { color: '#000' },
  list: { paddingHorizontal: 20 },
  card: { backgroundColor: '#1A1A1A', borderRadius: 12, marginBottom: 16, overflow: 'hidden', flexDirection: 'row', minHeight: 90 },
  freeCard: { backgroundColor: '#0D0D0D', borderWidth: 1, borderColor: '#333', borderStyle: 'dashed' },
  colorLeft: { width: 6 },
  cardContent: { padding: 16, flex: 1 },
  timeLabel: { color: '#888', fontSize: 12, marginBottom: 4 },
  subjectTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  freeTitle: { color: '#888', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  cardMeta: { color: '#AAA', fontSize: 14 },
  freeCta: { alignSelf: 'flex-start', borderBottomWidth: 1, borderBottomColor: '#4A90E2', paddingBottom: 2 },
  freeCtaText: { color: '#4A90E2', fontSize: 14, fontWeight: 'bold' }
});
