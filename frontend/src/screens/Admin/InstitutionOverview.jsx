import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedCircularProgress } from 'react-native-circular-progress'; // using 'react-native-circular-progress' which might be more common, or fallback to simple progress if absent
import socketService from '../../../services/socket';

export default function InstitutionOverview() {
  const [classes, setClasses] = useState([
    { id: '654321098765432109876543', name: 'CS-A', present: 45, total: 50 },
    { id: 'C02', name: 'CS-B', present: 30, total: 40 },
    { id: 'C03', name: 'IT-A', present: 38, total: 45 },
  ]);
  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const [liveLog, setLiveLog] = useState([]);

  const overallPresent = classes.reduce((acc, c) => acc + c.present, 0);
  const overallTotal = classes.reduce((acc, c) => acc + c.total, 0);
  const overallPercentage = overallTotal > 0 ? (overallPresent / overallTotal) * 100 : 0;

  useEffect(() => {
    socketService.connect();
    // Join a master room or multiple rooms
    classes.forEach(c => socketService.joinRoom(`class_${c.id}`));

    socketService.on('attendance:update', (payload) => {
      setLiveLog(prev => [payload, ...prev].slice(0, 50)); // keep last 50 events
      
      // Update count if possible
      setClasses(prevClasses => prevClasses.map(c => {
        // Here we'd map via class tracking, for mock we just increment current
        if(c.id === '654321098765432109876543') {
           return {...c, present: c.present + 1};
        }
        return c;
      }));
    });

    return () => {
      classes.forEach(c => socketService.leaveRoom(`class_${c.id}`));
      socketService.off('attendance:update');
      socketService.disconnect();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Institution Overview</Text>

      <View style={styles.overallContainer}>
        <View style={styles.progressRing}>
           {/* Fallback to simple circle text since we used progress/circular progress */}
           <View style={styles.ringGraphic}>
             <Text style={styles.percentageText}>{Math.round(overallPercentage)}<Text style={{fontSize: 24}}>%</Text></Text>
           </View>
        </View>
        <Text style={styles.totalStatsText}>{overallPresent} / {overallTotal} Present Today</Text>
      </View>

      <View style={{height: 60, marginBottom: 10}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingHorizontal: 20}}>
          {classes.map(c => (
            <TouchableOpacity 
              key={c.id} 
              style={[styles.classChip, selectedClass.id === c.id && styles.classChipActive]}
              onPress={() => setSelectedClass(c)}
            >
              <Text style={[styles.classChipText, selectedClass.id === c.id && {color: '#000'}]}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.feedContainer}>
        <Text style={styles.feedTitle}>Live Feed: {selectedClass.name}</Text>
        <ScrollView style={{flex: 1}}>
          {liveLog.length === 0 ? <Text style={styles.emptyText}>Waiting for scans...</Text> : null}
          {liveLog.map((log, idx) => (
            <View key={idx} style={styles.feedRow}>
              <Text style={styles.feedTime}>{new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
              <Text style={styles.feedName}>{log.studentName}</Text>
              <Text style={styles.feedStatus}>{log.status}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  header: { color: '#FFF', fontSize: 24, padding: 20, fontWeight: 'bold' },
  overallContainer: { alignItems: 'center', marginVertical: 20 },
  progressRing: { width: 160, height: 160, borderRadius: 80, borderWidth: 2, borderColor: '#333', justifyContent: 'center', alignItems: 'center' },
  ringGraphic: { alignItems: 'center', justifyContent: 'center' },
  percentageText: { color: '#FFF', fontSize: 64, fontWeight: '200' },
  totalStatsText: { color: '#888', marginTop: 16 },
  classChip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, backgroundColor: '#1A1A1A', marginRight: 10, justifyContent: 'center' },
  classChipActive: { backgroundColor: '#FFF' },
  classChipText: { color: '#888', fontWeight: 'bold' },
  feedContainer: { flex: 1, paddingHorizontal: 20 },
  feedTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 16 },
  feedRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  feedTime: { color: '#666', width: 60, fontFamily: 'monospace' },
  feedName: { color: '#FFF', flex: 1 },
  feedStatus: { color: '#28A745', fontWeight: 'bold' },
  emptyText: { color: '#444', fontStyle: 'italic' }
});
