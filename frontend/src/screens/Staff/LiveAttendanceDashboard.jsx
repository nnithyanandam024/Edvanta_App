import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInRight } from 'react-native-reanimated';
import socketService from '../../../services/socket';
import axios from 'axios';

export default function LiveAttendanceDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const testClassId = '654321098765432109876543'; // same dummy for socket room

  useEffect(() => {
    // 1. Initial Fetch of roster
    fetchRoster();

    // 2. Connect Socket and join room
    socketService.connect();
    socketService.joinRoom(`class_${testClassId}`);

    // 3. Listen for live updates
    socketService.on('attendance:update', handleLiveUpdate);

    return () => {
      socketService.off('attendance:update');
      socketService.leaveRoom(`class_${testClassId}`);
      socketService.disconnect();
    };
  }, []);

  const fetchRoster = async () => {
    try {
      // In a real app we'd fetch actual class roster. Using mock data initially.
      const mockClassRoster = [
        { studentId: 'S001', studentName: 'Alice Johnson', rollNo: '101', status: 'Absent' },
        { studentId: 'S002', studentName: 'Bob Smith', rollNo: '102', status: 'Absent' },
        { studentId: 'S003', studentName: 'Charlie Brown', rollNo: '103', status: 'Absent' },
      ];
      setStudents(mockClassRoster);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLiveUpdate = (payload) => {
    setStudents(prev => {
      // Check if student is already in list
      const existingIdx = prev.findIndex(s => s.studentId === payload.studentId);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].status = payload.status;
        return updated;
      } else {
        // New student marked
        return [...prev, {
          studentId: payload.studentId,
          studentName: payload.studentName,
          rollNo: payload.rollNo,
          status: payload.status,
          isNew: true // to trigger animation specifically if we want, or just re-render
        }];
      }
    });
  };

  const presentCount = students.filter(s => s.status === 'Present').length;
  const lateCount = students.filter(s => s.status === 'Late').length;
  const absentCount = students.filter(s => s.status === 'Absent').length;

  const renderStudent = ({ item }) => {
    let badgeStyle = styles.badgeAbsent;
    let textStyle = styles.badgeTextMuted;
    
    if (item.status === 'Present') {
      badgeStyle = styles.badgePresent;
      textStyle = styles.badgeText;
    } else if (item.status === 'Late') {
      badgeStyle = styles.badgeLate;
      textStyle = styles.badgeTextLate;
    }

    return (
      <Animated.View entering={FadeInRight} style={styles.row}>
        <View style={styles.studentInfo}>
          <Text style={styles.studentName}>{item.studentName}</Text>
          <Text style={styles.rollNo}>{item.rollNo || item.studentId}</Text>
        </View>
        <View style={[styles.badge, badgeStyle]}>
          <Text style={[styles.baseBadgeText, textStyle]}>{item.status}</Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Live Attendance</Text>
      
      {/* Stat Pills */}
      <View style={styles.statsContainer}>
        <View style={[styles.statPill, { borderBottomColor: '#28A745' }]}>
          <Text style={styles.statNumber}>{presentCount}</Text>
          <Text style={styles.statLabel}>Present</Text>
        </View>
        <View style={[styles.statPill, { borderBottomColor: '#FFC107' }]}>
          <Text style={styles.statNumber}>{lateCount}</Text>
          <Text style={styles.statLabel}>Late</Text>
        </View>
        <View style={[styles.statPill, { borderBottomColor: '#FF3B30' }]}>
          <Text style={styles.statNumber}>{absentCount}</Text>
          <Text style={styles.statLabel}>Absent</Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FFF" style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={students}
          keyExtractor={item => item.studentId}
          renderItem={renderStudent}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  header: { color: '#FFF', fontSize: 24, padding: 20, fontWeight: 'bold' },
  statsContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 20, justifyContent: 'space-between' },
  statPill: { flex: 1, alignItems: 'center', paddingVertical: 10, borderBottomWidth: 2, marginHorizontal: 5 },
  statNumber: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  statLabel: { color: '#888', fontSize: 12, marginTop: 4, textTransform: 'uppercase' },
  list: { paddingHorizontal: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#222' },
  studentInfo: { flex: 1 },
  studentName: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  rollNo: { color: '#888', fontSize: 14, fontFamily: 'monospace', marginTop: 4 },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 4, borderWidth: 1 },
  baseBadgeText: { fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  badgePresent: { backgroundColor: '#28A745', borderColor: '#28A745' },
  badgeText: { color: '#FFF' },
  badgeLate: { backgroundColor: 'transparent', borderColor: '#FFC107' },
  badgeTextLate: { color: '#FFC107' },
  badgeAbsent: { backgroundColor: 'transparent', borderColor: '#333' },
  badgeTextMuted: { color: '#666' }
});
