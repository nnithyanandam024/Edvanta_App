import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { SafeAreaView } from 'react-native-safe-area-context';
import dateFns from 'date-fns'; // Using date-fns functions if needed

const HOURS = Array.from({ length: 12 }, (_, i) => i + 7);
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MyTimetable() {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(false);
  const currentDayIndex = Math.max(0, new Date().getDay() - 1); // 0-5

  // Fixed test class Id
  const testClassId = '654321098765432109876543';

  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/timetable/${testClassId}`);
      if (res.data?.success) {
        setTimetable(res.data.data); // in real life filter by logged-in staff
      }
    } catch (err) {
      console.error('Fetch timetable error', err);
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Timetable</Text>
      {loading ? <ActivityIndicator size="large" color="#ffffff" style={{marginTop: 50}}/> : (
        <ScrollView horizontal>
          <ScrollView>
            <View style={styles.grid}>
              <View style={styles.row}>
                <View style={styles.timeAxisLabel}></View>
                {DAYS.map((day, dIdx) => (
                  <View key={dIdx} style={[styles.dayHeader, currentDayIndex === dIdx && styles.currentDayHeader]}>
                    <Text style={[styles.dayText, currentDayIndex === dIdx && styles.currentDayText]}>{day}</Text>
                  </View>
                ))}
              </View>

              {HOURS.map((hour, hIdx) => (
                <View key={hIdx} style={styles.row}>
                  <View style={styles.timeAxisLabel}>
                    <Text style={styles.timeText}>{hour > 12 ? hour - 12 : hour} {hour >= 12 ? 'PM' : 'AM'}</Text>
                  </View>
                  {DAYS.map((day, dIdx) => {
                    const slot = timetable.find(t => t.dayOfWeek === dIdx && t.slotIndex === hIdx);
                    // Dummy logic for missed class dot based on math to show UI feature
                    const missedAttendance = slot && hIdx < 3 && dIdx === currentDayIndex; 
                    
                    return (
                      <View key={dIdx} style={[styles.cell, slot && styles.filledCell, currentDayIndex === dIdx && styles.currentDayCol]}>
                        {slot && <View style={[styles.colorBar, {backgroundColor: '#4A90E2'}]} />}
                        {missedAttendance && <View style={styles.missedDot} />}
                        <Text style={styles.cellSubj}>{slot ? slot.subjectName : ''}</Text>
                        <Text style={styles.cellRoom}>{slot ? `Room ${slot.roomNumber}` : ''}</Text>
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>
          </ScrollView>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  header: { color: '#FFF', fontSize: 24, padding: 20, fontWeight: 'bold' },
  grid: { padding: 10 },
  row: { flexDirection: 'row' },
  timeAxisLabel: { width: 60, justifyContent: 'center', alignItems: 'center', borderRightWidth: 1, borderColor: '#333' },
  timeText: { color: '#888', fontSize: 12 },
  dayHeader: { width: 100, height: 40, justifyContent: 'center', alignItems: 'center' },
  currentDayHeader: { backgroundColor: '#1A1A1A', borderTopLeftRadius: 8, borderTopRightRadius: 8 },
  dayText: { color: '#FFF', fontWeight: '600' },
  currentDayText: { color: '#4A90E2' },
  cell: { width: 100, height: 80, borderBottomWidth: 1, borderRightWidth: 1, borderColor: '#333', padding: 5, overflow: 'hidden' },
  filledCell: { backgroundColor: '#1A1A1A' },
  currentDayCol: { backgroundColor: '#111' },
  colorBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  cellSubj: { color: '#FFF', fontSize: 13, marginLeft: 6, marginTop: 4, fontWeight: 'bold' },
  cellRoom: { color: '#888', fontSize: 10, marginLeft: 6, marginTop: 4 },
  missedDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF3B30', position: 'absolute', top: 6, right: 6 }
});
