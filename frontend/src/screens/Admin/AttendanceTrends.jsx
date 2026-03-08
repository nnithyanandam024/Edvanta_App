import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect, G, Text as SvgText } from 'react-native-svg';
import axios from 'axios';

export default function AttendanceTrends({ navigation }) {
  const [trendData, setTrendData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const classes = [
    { id: 'C01', name: 'CS-A', percentage: 92 },
    { id: 'C02', name: 'CS-B', percentage: 78 },
    { id: 'C03', name: 'IT-A', percentage: 85 }
  ];

  useEffect(() => {
    fetchGlobalTrends();
  }, []);

  const fetchGlobalTrends = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://10.0.2.2:5000/api/analytics/attendance/weekly/all');
      if (res.data?.success) {
        setTrendData(res.data.data);
      }
    } catch(err) {
      console.error(err);
    }
    setLoading(false);
  };

  const renderBarChart = () => {
    if (!trendData) return null;
    const maxVal = Math.max(...trendData.present, ...trendData.absent) || 1;
    const chartHeight = 200;
    const barWidth = 14;
    const gap = 30;

    return (
      <View style={styles.chartContainer}>
        <Svg width="100%" height="240">
          <G y={20}>
            {trendData.labels.map((label, idx) => {
              const pCount = trendData.present[idx];
              const aCount = trendData.absent[idx];
              const pHeight = (pCount / maxVal) * chartHeight;
              const aHeight = (aCount / maxVal) * chartHeight;
              const xPos = idx * (barWidth * 2 + gap) + 20;

              return (
                <G key={idx} x={xPos}>
                  {/* Present Bar */}
                  <Rect x={0} y={chartHeight - pHeight} width={barWidth} height={pHeight} fill="#000" rx={4} />
                  {/* Absent Bar */}
                  <Rect x={barWidth + 4} y={chartHeight - aHeight} width={barWidth} height={aHeight} fill="#FF3B30" rx={4} />
                  {/* Label */}
                  <SvgText x={barWidth + 2} y={chartHeight + 20} fontSize={10} fill="#666" textAnchor="middle">{label}</SvgText>
                </G>
              );
            })}
          </G>
        </Svg>
        <View style={styles.legend}>
          <View style={styles.legendItem}><View style={[styles.legendDot, {backgroundColor: '#000'}]} /><Text style={styles.legendText}>Present</Text></View>
          <View style={styles.legendItem}><View style={[styles.legendDot, {backgroundColor: '#FF3B30'}]} /><Text style={styles.legendText}>Absent</Text></View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Attendance Trends</Text>
      
      {loading ? <ActivityIndicator size="large" color="#000" style={{marginTop: 50}} /> : (
        <ScrollView>
          <Text style={styles.sectionTitle}>Weekly Overview</Text>
          {renderBarChart()}

          <Text style={styles.sectionTitle}>Classes Performance</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.classStrip}>
            {classes.map(c => {
              let color = '#28A745';
              if(c.percentage < 90 && c.percentage >= 75) color = '#FFC107';
              if(c.percentage < 75) color = '#FF3B30';

              return (
                <TouchableOpacity 
                  key={c.id} 
                  style={styles.classCard} 
                  onPress={() => navigation?.navigate('ClassDetailAnalytics', { classId: c.id, className: c.name })}
                >
                  <Text style={styles.className}>{c.name}</Text>
                  <Text style={[styles.classPercent, {color}]}>{c.percentage}%</Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { fontSize: 28, fontWeight: 'bold', padding: 20, color: '#000', fontFamily: 'Playfair Display' }, // Example of editorial font fallback
  sectionTitle: { fontSize: 18, fontWeight: 'bold', paddingHorizontal: 20, marginTop: 10, color: '#333' },
  chartContainer: { paddingVertical: 20, marginHorizontal: 10 },
  legend: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
  legendDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  legendText: { fontSize: 12, color: '#666' },
  classStrip: { paddingHorizontal: 20, marginTop: 15, marginBottom: 40 },
  classCard: { width: 140, height: 80, padding: 16, backgroundColor: '#F8F9FA', borderRadius: 8, marginRight: 15, borderWidth: 1, borderColor: '#EEE' },
  className: { fontSize: 14, color: '#666', fontWeight: 'bold' },
  classPercent: { fontSize: 24, fontWeight: 'bold', marginTop: 8 }
});
