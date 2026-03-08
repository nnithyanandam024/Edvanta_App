import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';

export default function FreePeriodPrompt({ visible, activities, onDismiss, onStartActivity }) {
  if (!visible || !activities || activities.length === 0) return null;

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.title}>You have a Free Period</Text>
          <Text style={styles.subtitle}>Make the most of your 60 minutes.</Text>
          
          {activities.slice(0, 2).map((act, idx) => (
             <View key={idx} style={styles.actRow}>
               <View style={styles.info}>
                 <Text style={styles.actTitle} numberOfLines={2}>{act.title}</Text>
                 <Text style={styles.actTime}>{act.estimatedMinutes} min</Text>
               </View>
               <TouchableOpacity style={styles.startBtn} onPress={() => onStartActivity(act)}>
                 <Text style={styles.startText}>Start</Text>
               </TouchableOpacity>
             </View>
          ))}
          
          <TouchableOpacity style={styles.dismissBtn} onPress={onDismiss}>
            <Text style={styles.dismissText}>Dismiss</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: 'rgba(255,255,255,0.95)', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#000', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 24 },
  actRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 1, shadowColor: '#000', shadowOffset:{width:0, height:1}, shadowOpacity: 0.1, shadowRadius: 2 },
  info: { flex: 1, paddingRight: 10 },
  actTitle: { fontSize: 16, fontWeight: '600', color: '#111', marginBottom: 4 },
  actTime: { fontSize: 12, color: '#888' },
  startBtn: { backgroundColor: '#000', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  startText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  dismissBtn: { marginTop: 16, alignItems: 'center', paddingVertical: 12 },
  dismissText: { color: '#888', fontSize: 16, fontWeight: '600' }
});
