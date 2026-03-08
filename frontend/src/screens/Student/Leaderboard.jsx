import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

export default function Leaderboard() {
  const [board, setBoard] = useState([]);
  const [loading, setLoading] = useState(true);

  // Student perspective - Assuming this user
  const currentStudentId = '654321098765432109876543'; 

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get('http://10.0.2.2:5000/api/leaderboard?limit=20');
      if (res.data?.success) {
         setBoard(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  const renderRankBadge = (rank) => {
    let color = '#DDD';
    let text = rank.toString();
    if (rank === 1) { color = '#FFD700'; text = '🥇'; }
    if (rank === 2) { color = '#C0C0C0'; text = '🥈'; }
    if (rank === 3) { color = '#CD7F32'; text = '🥉'; }

    return (
      <View style={[styles.rankBadge, { backgroundColor: rank <= 3 ? '#FFF' : '#333' }]}>
         <Text style={[styles.rankText, { color: rank <= 3 ? '#000' : '#FFF', fontSize: rank <= 3 ? 20 : 14 }]}>{text}</Text>
      </View>
    );
  };

  const renderItem = ({ item }) => {
    const isMe = item.studentId === currentStudentId;
    
    return (
      <View style={[styles.card, isMe && styles.cardMe]}>
        <View style={styles.rankCol}>
           {renderRankBadge(item.rank)}
        </View>
        <View style={styles.infoCol}>
           <Text style={[styles.name, isMe && {color: '#FFF'}]}>{item.name}{isMe ? ' (You)' : ''}</Text>
           <Text style={[styles.context, isMe && {color: '#AAA'}]}>{item.context} | 🔥 {item.streak}</Text>
        </View>
        <View style={styles.scoreCol}>
           <Text style={[styles.score, isMe && {color: '#FFF'}]}>{item.coins} 🪙</Text>
        </View>
      </View>
    );
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#FFF" /></View>;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Global Leaderboard</Text>
      <Text style={styles.subtext}>Top students rated by engagement coins</Text>
      
      <FlatList
        data={board}
        keyExtractor={item => item.studentId}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0D0D0D' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#FFF', paddingHorizontal: 20, paddingTop: 20, fontFamily: 'Playfair Display' },
  subtext: { fontSize: 14, color: '#888', paddingHorizontal: 20, marginBottom: 20 },
  list: { paddingHorizontal: 16, paddingBottom: 40 },
  
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardMe: { backgroundColor: '#007AFF', borderColor: '#005BBB', borderWidth: 2 },
  
  rankCol: { width: 50, alignItems: 'center', justifyContent: 'center' },
  rankBadge: { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center' },
  rankText: { fontWeight: 'bold' },
  
  infoCol: { flex: 1, paddingHorizontal: 10 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  context: { fontSize: 12, color: '#888' },
  
  scoreCol: { width: 80, alignItems: 'flex-end', justifyContent: 'center' },
  score: { fontSize: 16, fontWeight: 'bold', color: '#FAD201' }
});
