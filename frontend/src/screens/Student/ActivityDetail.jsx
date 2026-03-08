import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

export default function ActivityDetail({ route, navigation }) {
  const { activity, studentId } = route.params;
  const [logging, setLogging] = useState(false);

  const openLink = () => {
    if (activity.url) {
      Linking.openURL(activity.url).catch(e => console.error(e));
    }
  };

  const markComplete = async () => {
    setLogging(true);
    try {
      const res = await axios.post('http://10.0.2.2:5000/api/activities/log', {
        studentId,
        activityId: activity.id,
        durationMinutes: activity.estimatedMinutes,
        title: activity.title
      });

      if (res.data?.success) {
        Alert.alert("Awesome!", "Activity logged successfully. Keep up the good work!", [
          { text: "OK", onPress: () => navigation?.goBack() }
        ]);
      }
    } catch(err) {
      console.error(err);
      Alert.alert("Error", "Could not log activity.");
    }
    setLogging(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Text style={styles.backTxt}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.chip}><Text style={styles.chipTxt}>{activity.type.toUpperCase()}</Text></View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{activity.title}</Text>
        
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Time:</Text>
          <Text style={styles.metaVal}>{activity.estimatedMinutes} Mins</Text>
        </View>
        
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Tags:</Text>
          <Text style={styles.metaVal}>{activity.tags}</Text>
        </View>

        <TouchableOpacity style={styles.linkBtn} onPress={openLink}>
          <Text style={styles.linkBtnText}>Open Activity Material ↗</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.completeBtn} onPress={markComplete} disabled={logging}>
          {logging ? <ActivityIndicator color="#FFF" /> : <Text style={styles.completeText}>✓ Mark as Complete</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderColor: '#EEE' },
  backBtn: { padding: 8, marginLeft: -8 },
  backTxt: { fontSize: 16, color: '#007AFF' },
  chip: { backgroundColor: '#F0F0F0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  chipTxt: { fontSize: 12, fontWeight: 'bold', color: '#555' },
  content: { flex: 1, padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#111', marginBottom: 30, lineHeight: 40 },
  metaRow: { flexDirection: 'row', marginBottom: 16 },
  metaLabel: { width: 60, fontSize: 16, color: '#888', fontWeight: '600' },
  metaVal: { flex: 1, fontSize: 16, color: '#111' },
  linkBtn: { marginTop: 40, backgroundColor: '#F8F9FA', padding: 20, borderRadius: 12, borderWidth: 1, borderColor: '#DDD', alignItems: 'center' },
  linkBtnText: { color: '#007AFF', fontSize: 16, fontWeight: 'bold' },
  footer: { padding: 20, borderTopWidth: 1, borderColor: '#EEE' },
  completeBtn: { backgroundColor: '#000', padding: 18, borderRadius: 12, alignItems: 'center' },
  completeText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});
