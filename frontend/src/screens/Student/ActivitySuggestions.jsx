import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import axios from 'axios';

export default function ActivitySuggestions({ navigation, studentId }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSuggestions();
  }, [studentId]);

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/activities/suggest/${studentId}?duration=45`);
      if (res.data?.success) {
        setActivities(res.data.data);
      }
    } catch(err) {
      console.error('Fetch activities error', err);
    }
    setLoading(false);
  };

  const getAccentColor = (type) => {
    switch(type) {
      case 'code': return '#34C759'; // Green
      case 'read': return '#007AFF'; // Blue
      case 'quiz': return '#FF9500'; // Orange
      case 'task': return '#AF52DE'; // Purple
      default: return '#8E8E93';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'code': return '💻';
      case 'read': return '📖';
      case 'quiz': return '❓';
      case 'task': return '✅';
      default: return '📌';
    }
  };

  if (loading && activities.length === 0) {
     return (
       <View style={{height: 200, justifyContent: 'center'}}>
         <ActivityIndicator color="#000" />
       </View>
     );
  }

  if (activities.length === 0) {
      return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Suggested for You</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
        {activities.map(act => (
          <TouchableOpacity 
            key={act.id} 
            style={styles.card}
            onPress={() => navigation?.navigate('ActivityDetail', { activity: act, studentId })}
            activeOpacity={0.8}
          >
            <View style={[styles.leftAccent, { backgroundColor: getAccentColor(act.type) }]} />
            <View style={styles.cardContent}>
              <View style={styles.topRow}>
                <Text style={styles.icon}>{getTypeIcon(act.type)}</Text>
                <View style={styles.diffDots}>
                  {Array.from({length: 3}).map((_, i) => (
                    <View key={i} style={[styles.dot, { backgroundColor: i < act.difficulty ? '#333' : '#DDD' }]} />
                  ))}
                </View>
              </View>
              <Text style={styles.title} numberOfLines={3}>{act.title}</Text>
              <Text style={styles.timeLabel}>{act.estimatedMinutes} min</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 20 },
  header: { fontSize: 18, fontWeight: 'bold', paddingHorizontal: 20, marginBottom: 12, color: '#000' },
  list: { paddingHorizontal: 15 },
  card: { width: 160, height: 200, backgroundColor: '#F8F9FA', borderRadius: 12, marginRight: 15, flexDirection: 'row', overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOffset: {width:0, height:2}, shadowOpacity: 0.1, shadowRadius: 4 },
  leftAccent: { width: 6, height: '100%' },
  cardContent: { flex: 1, padding: 16, justifyContent: 'space-between' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  icon: { fontSize: 24, marginBottom: 10 },
  diffDots: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, marginLeft: 3 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#111', lineHeight: 22 },
  timeLabel: { fontSize: 12, color: '#666', fontWeight: 'bold' }
});
