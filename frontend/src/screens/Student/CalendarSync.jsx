import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CalendarSync({ navigation }) {
  const studentId = '654321098765432109876543'; // specific mock ID

  const handleSync = async () => {
    const url = `http://10.0.2.2:5000/api/calendar/sync/${studentId}.ics`;
    
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        // Fallback for emulator without proper URL handlers
        Alert.alert("Link Copied", `Sync URL: ${url}\n\nAdd this to Google/Apple Calendar subscriptions.`);
      }
    } catch (error) {
      console.error("An error occurred", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
         <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
            <Text style={styles.backTxt}>← Back</Text>
         </TouchableOpacity>
      </View>

      <View style={styles.content}>
         <View style={styles.iconWrapper}>
            <Text style={styles.icon}>📅</Text>
         </View>
         <Text style={styles.title}>Sync with Calendar</Text>
         <Text style={styles.subtitle}>
            Export your AI-generated daily routines and class timetables directly to your Google, Apple, or Outlook calendar.
         </Text>

         <View style={styles.featureBox}>
            <Text style={styles.fText}>✔️ Live updates when your AI routine changes</Text>
            <Text style={styles.fText}>✔️ Exam schedules automatically injected</Text>
            <Text style={styles.fText}>✔️ Timetable class alerts</Text>
         </View>

         <TouchableOpacity style={styles.syncBtn} onPress={handleSync}>
            <Text style={styles.syncBtnTxt}>Subscribe via .ICS Link</Text>
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { padding: 20 },
  backBtn: { paddingVertical: 10 },
  backTxt: { fontSize: 16, color: '#007AFF', fontWeight: 'bold' },
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 30, paddingTop: 40 },
  iconWrapper: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#F0F8FF', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  icon: { fontSize: 50 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111', marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', lineHeight: 24, marginBottom: 40 },
  featureBox: { backgroundColor: '#F8F9FA', padding: 20, borderRadius: 16, width: '100%', marginBottom: 40 },
  fText: { fontSize: 14, color: '#333', marginBottom: 10, fontWeight: '500' },
  syncBtn: { backgroundColor: '#000', paddingVertical: 18, paddingHorizontal: 30, borderRadius: 30, width: '100%', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: {width:0, height:2}, shadowOpacity: 0.2 },
  syncBtnTxt: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});
