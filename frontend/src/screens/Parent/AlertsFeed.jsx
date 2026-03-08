import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { formatDistanceToNow } from 'date-fns';

export default function AlertsFeed() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Dummy Parent ID
  const testParentId = '654321098765432109879999';

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/alerts/${testParentId}`);
      if (res.data?.success) {
        setAlerts(res.data.data);
      }
    } catch (err) {
      console.error('Fetch alerts error', err);
    }
    setLoading(false);
  };

  const markAsRead = async (id) => {
    try {
      // Optimistic Update
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, read: true } : a));
      await axios.patch(`http://10.0.2.2:5000/api/alerts/${id}/read`);
    } catch (err) {
      console.error('Mark read error', err);
    }
  };

  const renderItem = ({ item }) => {
    let accentColor = '#333';
    switch (item.type) {
      case 'absent': accentColor = '#8B0000'; break; // Deep red
      case 'late': accentColor = '#FFC107'; break; // Amber
      case 'risk': accentColor = '#483D8B'; break; // Slate blue
    }

    const isUnread = !item.read;

    return (
      <TouchableOpacity 
        style={[styles.card, { borderLeftColor: isUnread ? accentColor : '#ddd', borderLeftWidth: 4 }]} 
        onPress={() => markAsRead(item._id)}
        activeOpacity={0.8}
      >
        <View style={styles.content}>
          <Text style={styles.studentName}>{item.message.split('was')[0] || "Student"}</Text>
          <Text style={styles.message}>{item.message}</Text>
          <View style={styles.footer}>
            <Text style={styles.periodName}>{item.periodName}</Text>
            <Text style={styles.timestamp}>{formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}</Text>
          </View>
        </View>
        <View style={styles.statusChip}>
          <Text style={[styles.statusText, { color: accentColor }]}>{item.type}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Alerts Feed</Text>
      <FlatList
        data={alerts}
        keyExtractor={item => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchAlerts} tintColor="#000" />}
        ListEmptyComponent={<Text style={styles.emptyText}>No alerts right now. All good!</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { color: '#000', fontSize: 24, padding: 20, fontWeight: 'bold' },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: { backgroundColor: '#F8F9FA', borderRadius: 8, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'flex-start', elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  content: { flex: 1, paddingRight: 10 },
  studentName: { fontSize: 18, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  message: { fontSize: 14, color: '#444', marginBottom: 10, lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  periodName: { fontSize: 12, color: '#666', fontWeight: 'bold' },
  timestamp: { fontSize: 12, color: '#888' },
  statusChip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#EEE' },
  statusText: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#888' }
});
