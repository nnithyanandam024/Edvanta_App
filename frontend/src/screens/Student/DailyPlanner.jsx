import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import CheckBox from '@react-native-community/checkbox'; // Assuming installed or pseudo

export default function DailyPlanner({ navigation }) {
  const [routine, setRoutine] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const studentId = '654321098765432109876543';

  useFocusEffect(
    useCallback(() => {
      fetchRoutine();
    }, [])
  );

  const fetchRoutine = async () => {
    setLoading(true);
    try {
      const dateStr = new Date().toISOString().split('T')[0];
      const res = await axios.get(`http://10.0.2.2:5000/api/routine/${studentId}?date=${dateStr}`);
      if (res.data?.success) {
        setRoutine(res.data.data);
      }
    } catch(err) {
      if (err.response && err.response.status === 404) {
         setRoutine(null); // Explicitly no routine
      } else {
         console.error('Fetch routine error', err);
      }
    }
    setLoading(false);
  };

  const toggleTask = async (task) => {
    // Optimistic UI
    const newStatus = !task.completed;
    const updatedTasks = routine.tasks.map(t => t.id === task.id ? { ...t, completed: newStatus } : t);
    setRoutine({ ...routine, tasks: updatedTasks });

    try {
      await axios.patch(`http://10.0.2.2:5000/api/routine/${routine._id}/task/${task.id}`, { completed: newStatus });
    } catch(err) {
      console.error(err);
      // Revert optimistic
      fetchRoutine();
    }
  };

  const renderTask = ({ item }) => {
    let accentColor = '#333';
    switch (item.type) {
       case 'study': accentColor = '#8E2DE2'; break;
       case 'code': accentColor = '#34C759'; break;
       case 'rest': accentColor = '#FF9500'; break;
       case 'class': accentColor = '#007AFF'; break;
    }

    return (
      <View style={[styles.taskRow, item.completed && styles.taskRowCompleted]}>
        <View style={styles.timeCol}>
           <Text style={[styles.timeText, item.completed && styles.timeTextCompleted]}>{item.timeBlock.split(' - ')[0]}</Text>
        </View>
        <View style={[styles.taskCard, { borderLeftColor: item.completed ? '#CCC' : accentColor }]}>
           <View style={{flex: 1}}>
              <Text style={[styles.taskTitle, item.completed && styles.taskTitleCompleted]}>{item.title}</Text>
              <Text style={styles.taskType}>{item.type.toUpperCase()}</Text>
           </View>
           <TouchableOpacity style={styles.checkWrapper} onPress={() => toggleTask(item)}>
              <View style={[styles.checkBox, item.completed && styles.checkBoxActive]}>
                 {item.completed && <Text style={{color: '#FFF', fontWeight: 'bold'}}>✓</Text>}
              </View>
           </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (loading) {
     return <View style={styles.center}><ActivityIndicator size="large" color="#000" /></View>;
  }

  if (!routine) {
     return (
       <SafeAreaView style={styles.container}>
         <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>No Plan for Today</Text>
            <Text style={styles.emptySub}>Set a daily goal to get an AI-generated personalized schedule.</Text>
            <TouchableOpacity style={styles.createBtn} onPress={() => navigation?.navigate('GoalSetup', { studentId })}>
               <Text style={styles.createBtnTxt}>Create Daily Plan</Text>
            </TouchableOpacity>
         </View>
       </SafeAreaView>
     );
  }

  const progress = routine.tasks.length ? (routine.tasks.filter(t => t.completed).length / routine.tasks.length) * 100 : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.dateLabel}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
        <Text style={styles.goalText}>Focus: {routine.goal}</Text>
      </View>
      
      <View style={styles.progressHeader}>
         <View style={styles.progressBarBg}>
           <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
         </View>
         <Text style={styles.progressText}>{Math.round(progress)}% Completed</Text>
      </View>

      <FlatList
        data={routine.tasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF' },
  header: { padding: 20, paddingBottom: 10 },
  dateLabel: { fontSize: 28, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  goalText: { fontSize: 16, color: '#666', fontStyle: 'italic' },
  progressHeader: { paddingHorizontal: 20, marginBottom: 20 },
  progressBarBg: { height: 6, backgroundColor: '#EEE', borderRadius: 3, marginBottom: 8 },
  progressBarFill: { height: '100%', backgroundColor: '#000', borderRadius: 3 },
  progressText: { textAlign: 'right', fontSize: 12, fontWeight: 'bold', color: '#000' },
  list: { paddingHorizontal: 20, paddingBottom: 40 },
  taskRow: { flexDirection: 'row', marginBottom: 16 },
  taskRowCompleted: { opacity: 0.6 },
  timeCol: { width: 75, paddingRight: 10, alignItems: 'flex-end', justifyContent: 'center' },
  timeText: { fontSize: 12, fontWeight: 'bold', color: '#666' },
  timeTextCompleted: { color: '#AAA' },
  taskCard: { flex: 1, backgroundColor: '#F8F9FA', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 6 },
  taskTitle: { fontSize: 16, fontWeight: 'bold', color: '#111', marginBottom: 4 },
  taskTitleCompleted: { textDecorationLine: 'line-through', color: '#888' },
  taskType: { fontSize: 10, color: '#888', fontWeight: 'bold', textTransform: 'uppercase' },
  checkWrapper: { paddingLeft: 10 },
  checkBox: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#CCC', justifyContent: 'center', alignItems: 'center' },
  checkBoxActive: { backgroundColor: '#000', borderColor: '#000' },
  
  // Empty State
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  emptyIcon: { fontSize: 60, marginBottom: 20 },
  emptyTitle: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 10 },
  emptySub: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30, lineHeight: 24 },
  createBtn: { backgroundColor: '#000', paddingHorizontal: 24, paddingVertical: 16, borderRadius: 30 },
  createBtnTxt: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
