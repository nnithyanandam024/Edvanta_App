import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

export default function ClassDetailAnalytics({ route }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Using dummy classId if not arriving via navigation props
  const classId = route?.params?.classId || 'C01';
  const className = route?.params?.className || 'CS-A';

  useEffect(() => {
    fetchDetail();
  }, [classId]);

  const fetchDetail = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/analytics/class/${classId}`);
      if (res.data?.success) {
        setData(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>{className} Analytics</Text>

      {loading || !data ? <ActivityIndicator size="large" color="#000" style={{marginTop: 50}} /> : (
        <ScrollView contentContainerStyle={styles.content}>
          
          <Text style={styles.sectionTitle}>Absenteeism Heatmap</Text>
          <View style={styles.heatmapCard}>
            {Object.entries(data.heatmap).map(([day, periods], idx) => (
              <View key={idx} style={styles.heatRow}>
                <Text style={styles.heatDayLabel}>{day}</Text>
                {Object.entries(periods).map(([period, count], pIdx) => {
                  let bg = '#E3F2FD';
                  if(count > 5) bg = '#BBDEFB';
                  if(count > 10) bg = '#64B5F6';
                  if(count > 15) bg = '#2196F3';
                  
                  return (
                    <View key={pIdx} style={[styles.heatBox, {backgroundColor: bg}]}>
                      <Text style={[styles.heatText, {color: count > 10 ? '#FFF' : '#333'}]}>{period}{'\n'}{count}</Text>
                    </View>
                  )
                })}
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Top Absent Students</Text>
          <View style={styles.topAbsentCard}>
            {data.topAbsent.map((student, idx) => (
              <View key={idx} style={styles.absentRow}>
                <Text style={styles.absentName}>{idx + 1}. {student.name}</Text>
                <Text style={styles.absentCount}>{student.absences} Days Missed</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Task Completion</Text>
          <View style={styles.taskCard}>
            <Text style={styles.taskRatio}>{data.taskRatio}</Text>
            <Text style={styles.taskSub}>of AI suggested micro-tasks completed during free periods.</Text>
          </View>
          
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { fontSize: 24, fontWeight: 'bold', padding: 20, color: '#000' },
  content: { paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 10, marginBottom: 15, color: '#333' },
  
  heatmapCard: { backgroundColor: '#F8F9FA', borderRadius: 8, padding: 16, marginBottom: 30, borderWidth: 1, borderColor: '#EEE' },
  heatRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  heatDayLabel: { width: 80, fontSize: 14, fontWeight: 'bold', color: '#666' },
  heatBox: { flex: 1, height: 60, marginHorizontal: 4, borderRadius: 4, justifyContent: 'center', alignItems: 'center' },
  heatText: { textAlign: 'center', fontSize: 12, fontWeight: 'bold' },

  topAbsentCard: { backgroundColor: '#F8F9FA', borderRadius: 8, padding: 16, marginBottom: 30, borderWidth: 1, borderColor: '#EEE' },
  absentRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  absentName: { fontSize: 16, color: '#333' },
  absentCount: { fontSize: 14, color: '#FF3B30', fontWeight: 'bold' },

  taskCard: { backgroundColor: '#FAF5FF', borderRadius: 8, padding: 20, marginBottom: 40, alignItems: 'center', borderWidth: 1, borderColor: '#E9D8FD' },
  taskRatio: { fontSize: 36, fontWeight: 'bold', color: '#6B46C1', marginBottom: 8 },
  taskSub: { fontSize: 14, color: '#805AD5', textAlign: 'center' }
});
