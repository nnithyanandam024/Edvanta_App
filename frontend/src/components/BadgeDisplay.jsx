import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function BadgeDisplay({ badges }) {
  if (!badges || badges.length === 0) {
     return (
       <View style={styles.emptyContainer}>
         <Text style={styles.emptyText}>Keep attending classes and completing tasks to earn your first badge!</Text>
       </View>
     );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Your Achievements</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
        {badges.map((badge, idx) => (
          <View key={idx} style={styles.badgeCard}>
             <View style={styles.iconCircle}>
                <Text style={styles.icon}>{badge.icon}</Text>
             </View>
             <Text style={styles.badgeName} numberOfLines={2}>{badge.name}</Text>
             <Text style={styles.badgeDesc} numberOfLines={2}>{badge.description}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111', paddingHorizontal: 20, marginBottom: 16 },
  list: { paddingHorizontal: 15 },
  badgeCard: { width: 120, backgroundColor: '#F8F9FA', borderRadius: 12, padding: 12, marginRight: 15, alignItems: 'center', borderWidth: 1, borderColor: '#EEE' },
  iconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#E3F2FD', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  icon: { fontSize: 32 },
  badgeName: { fontSize: 14, fontWeight: 'bold', color: '#000', textAlign: 'center', marginBottom: 4 },
  badgeDesc: { fontSize: 10, color: '#666', textAlign: 'center' },
  emptyContainer: { padding: 20, backgroundColor: '#F8F9FA', borderRadius: 12, marginHorizontal: 20, alignItems: 'center', marginTop: 20 },
  emptyText: { color: '#888', fontStyle: 'italic', textAlign: 'center' }
});
