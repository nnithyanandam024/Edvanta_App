import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Polyline } from 'react-native-svg';
import axios from 'axios';
import { FlagIcon } from 'react-native-heroicons/outline'; // Pseudo icon import, but we'll use a text emoji or standard RN vector icon if it breaks

export default function StudentRiskList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRiskList();
  }, []);

  const fetchRiskList = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://10.0.2.2:5000/api/analytics/students/at-risk');
      if (res.data?.success) {
        setStudents(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  const triggerAlert = (student) => {
    Alert.alert(
      "Send Alert",
      `Notify parents of ${student.name} regarding poor attendance?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Send Notice", onPress: () => console.log('Notice sent to', student.name) }
      ]
    );
  };

  const renderSparkline = (trend) => {
    // trend is e.g. [1,0,1,0,0,1]
    const width = 60;
    const height = 20;
    const stepX = width / Math.max(1, trend.length - 1);
    
    const points = trend.map((val, i) => {
      const px = i * stepX;
      const py = val === 1 ? 0 : height; // 1 = present (top), 0 = absent (bottom)
      return `${px},${py}`;
    }).join(' ');

    return (
      <Svg width={width} height={height}>
        <Polyline points={points} fill="none" stroke="#666" strokeWidth="2" />
      </Svg>
    );
  };

  const renderItem = ({ item }) => {
    const percent = parseFloat(item.percentage);
    let color = '#E0F2F1'; // neutral tint
    let barColor = '#28A745';
    
    if (percent < 90 && percent >= 75) { barColor = '#FFC107'; color = '#FFF8E1'; }
    if (percent < 75) { barColor = '#FF3B30'; color = '#FFEBEE'; }

    // Represent the attendance mathematically as the fill bar width behind the row
    const fillWidth = `${Math.min(100, percent)}%`;

    return (
      <View style={styles.rowWrapper}>
        <View style={[styles.fillBar, { backgroundColor: color, width: fillWidth }]} />
        <View style={styles.rowContent}>
          <View style={styles.infoCol}>
            <Text style={styles.studentName}>{item.name}</Text>
            <Text style={[styles.percentageText, {color: barColor}]}>{item.percentage}%</Text>
          </View>
          <View style={styles.sparklineCol}>
            {renderSparkline(item.trend)}
          </View>
          <TouchableOpacity style={styles.actionBtn} onPress={() => triggerAlert(item)}>
            <Text style={{fontSize: 20}}>⚠️</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>At-Risk Students</Text>
      <Text style={styles.subtext}>Students below 75% attendance threshold</Text>

      {loading ? <ActivityIndicator size="large" color="#000" style={{marginTop: 50}} /> : (
        <FlatList
          data={students}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { fontSize: 24, fontWeight: 'bold', paddingHorizontal: 20, paddingTop: 20, color: '#000' },
  subtext: { fontSize: 14, color: '#666', paddingHorizontal: 20, marginBottom: 20 },
  list: { paddingHorizontal: 20 },
  rowWrapper: { position: 'relative', height: 70, marginBottom: 12, borderRadius: 8, overflow: 'hidden', backgroundColor: '#F8F9FA' },
  fillBar: { position: 'absolute', top: 0, bottom: 0, left: 0 }, // dynamically sized via inline styles
  rowContent: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 },
  infoCol: { flex: 1 },
  studentName: { fontSize: 16, fontWeight: '600', color: '#000' },
  percentageText: { fontSize: 14, fontWeight: 'bold', marginTop: 4 },
  sparklineCol: { width: 70, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  actionBtn: { padding: 8 }
});
