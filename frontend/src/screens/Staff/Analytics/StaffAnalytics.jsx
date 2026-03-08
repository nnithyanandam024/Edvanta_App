import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { Svg, Circle } from 'react-native-svg';
import DateTimePicker from '@react-native-community/datetimepicker';

// Placeholder for SVG imports
import CalendarIcon from '../../../assets/Staff/Calendar.svg';

const StaffAnalytics = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [analyticsData, setAnalyticsData] = useState({
    present: 410,
    absent: 142,
    od: 340,
    absentees: [
      { id: 1, name: 'Prakash Raj', date: '2024/10/23', initials: 'PR' },
      { id: 2, name: 'Prakash Raj', date: '2024/10/23', initials: 'PR' },
      { id: 3, name: 'Prakash Raj', date: '2024/10/23', initials: 'PR' },
      { id: 4, name: 'Prakash Raj', date: '2024/10/23', initials: 'PR' },
      { id: 5, name: 'Prakash Raj', date: '2024/10/23', initials: 'PR' },
    ],
  });

  // Format date for display
  const formatDate = (date) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  // Format date for API call (YYYY-MM-DD)
  const formatDateForAPI = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // BACKEND INTEGRATION POINT
  const fetchAnalyticsData = async (date) => {
    try {
      const dateString = formatDateForAPI(date);
      console.log('Fetching analytics for date:', dateString);
      
      // TODO: Replace with actual API call
      // const response = await fetch(`YOUR_API_ENDPOINT/analytics?date=${dateString}`);
      // const data = await response.json();
      // setAnalyticsData(data);
      
      // Demo: Simulate different data for different dates
      const dayOfMonth = date.getDate();
      setAnalyticsData({
        present: 350 + (dayOfMonth * 10),
        absent: 100 + (dayOfMonth * 5),
        od: 300 + (dayOfMonth * 8),
        absentees: [
          { id: 1, name: 'Prakash Raj', date: dateString, initials: 'PR' },
          { id: 2, name: 'Sharma Kumar', date: dateString, initials: 'SK' },
          { id: 3, name: 'Anjali Devi', date: dateString, initials: 'AD' },
          { id: 4, name: 'Ravi Shankar', date: dateString, initials: 'RS' },
          { id: 5, name: 'Meena Singh', date: dateString, initials: 'MS' },
        ],
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
      Alert.alert('Error', 'Failed to fetch analytics data');
    }
  };

  // Fetch data when date changes
  useEffect(() => {
    fetchAnalyticsData(selectedDate);
  }, [selectedDate]);

  // Handle date change
  const onDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    if (date) {
      setSelectedDate(date);
    }
  };

  // Toggle date picker
  const toggleDatePicker = () => {
    setShowDatePicker(!showDatePicker);
  };

  const total = analyticsData.present + analyticsData.absent + analyticsData.od;

  const calculatePercentage = (value) => {
    return Math.round((value / total) * 100);
  };

  const presentPercent = calculatePercentage(analyticsData.present);
  const absentPercent = calculatePercentage(analyticsData.absent);
  const odPercent = calculatePercentage(analyticsData.od);

  const exportToPDF = async () => {
    // BACKEND INTEGRATION POINT
    try {
      const dateString = formatDateForAPI(selectedDate);
      
      // Option 1: Use react-native-html-to-pdf or react-native-pdf-lib
      // Option 2: Send data to backend to generate PDF
      // const response = await fetch('YOUR_API_ENDPOINT/export-pdf', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ ...analyticsData, date: dateString }),
      // });
      // const pdfUrl = await response.json();
      // Share or download the PDF using react-native-share or react-native-fs

      Alert.alert(
        'Export PDF',
        `Exporting analytics for ${formatDate(selectedDate)}`,
        [{ text: 'OK' }]
      );
      console.log('Exporting analytics data:', { ...analyticsData, date: dateString });
    } catch (error) {
      console.error('Error exporting PDF:', error);
      Alert.alert('Error', 'Failed to export PDF');
    }
  };

  const DonutChart = () => {
    const size = 200;
    const strokeWidth = 32;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    const presentDash = (presentPercent / 100) * circumference;
    const absentDash = (absentPercent / 100) * circumference;
    const odDash = (odPercent / 100) * circumference;

    return (
      <View style={styles.chartContainer}>
        <Svg width={size} height={size}>
          {/* Background circle */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#f3f4f6"
            strokeWidth={strokeWidth}
            fill="none"
          />

          {/* Present - Green */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#22c55e"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${presentDash} ${circumference}`}
            strokeDashoffset={circumference * 0.25}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />

          {/* OD - Yellow */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#fbbf24"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${odDash} ${circumference}`}
            strokeDashoffset={circumference * 0.25 - presentDash}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />

          {/* Absent - Red */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#ef4444"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${absentDash} ${circumference}`}
            strokeDashoffset={circumference * 0.25 - presentDash - odDash}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>

        <View style={styles.chartCenter}>
          <Text style={styles.chartPercentage}>{presentPercent}%</Text>
          <Text style={styles.chartLabel}>All Average Attnd</Text>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
      </View>

      {/* Date Card - Now clickable */}
      <TouchableOpacity 
        style={styles.dateCard}
        onPress={toggleDatePicker}
        activeOpacity={0.7}
      >
        <Text style={styles.dateText}>{formatDate(selectedDate)}</Text>
        <CalendarIcon width={20} height={20} />
      </TouchableOpacity>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onDateChange}
          maximumDate={new Date()}
          textColor="#000000"
        />
      )}

      {/* Chart Card */}
      <View style={styles.chartCard}>
        <DonutChart />

        {/* Legend */}
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={styles.legendLeft}>
              <View style={[styles.legendDot, { backgroundColor: '#22c55e' }]} />
              <Text style={styles.legendText}>Present</Text>
            </View>
            <View style={styles.legendRight}>
              <Text style={styles.legendCount}>{analyticsData.present}</Text>
              <Text style={styles.legendPercent}>{presentPercent}%</Text>
            </View>
          </View>

          <View style={styles.legendItem}>
            <View style={styles.legendLeft}>
              <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
              <Text style={styles.legendText}>Absent</Text>
            </View>
            <View style={styles.legendRight}>
              <Text style={styles.legendCount}>{analyticsData.absent}</Text>
              <Text style={styles.legendPercent}>{absentPercent}%</Text>
            </View>
          </View>

          <View style={styles.legendItem}>
            <View style={styles.legendLeft}>
              <View style={[styles.legendDot, { backgroundColor: '#fbbf24' }]} />
              <Text style={styles.legendText}>OD</Text>
            </View>
            <View style={styles.legendRight}>
              <Text style={styles.legendCount}>{analyticsData.od}</Text>
              <Text style={styles.legendPercent}>{odPercent}%</Text>
            </View>
          </View>
        </View>

        {/* Export Button */}
        <TouchableOpacity style={styles.exportButton} onPress={exportToPDF}>
          <Text style={styles.exportButtonText}>Export PDF</Text>
        </TouchableOpacity>
      </View>

      {/* Absentees List */}
      <View style={styles.absenteesCard}>
        <View style={styles.absenteesHeader}>
          <Text style={styles.absenteesTitle}>List Of Absentees</Text>
          {/* <CalendarIcon width={20} height={20} /> */}
        </View>

        {analyticsData.absentees.length > 0 ? (
          analyticsData.absentees.map((absentee) => (
            <View key={absentee.id} style={styles.absenteeItem}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{absentee.initials}</Text>
              </View>
              <View style={styles.absenteeInfo}>
                <Text style={styles.absenteeName}>{absentee.name}</Text>
                <Text style={styles.absenteeDate}>{absentee.date}</Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No absentees for this date</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    paddingVertical: 5,
  },
  dateCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  chartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
  },
  chartCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartPercentage: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  chartLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  legendContainer: {
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  legendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 15,
    color: '#374151',
  },
  legendRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  legendCount: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    minWidth: 40,
    textAlign: 'right',
  },
  legendPercent: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  exportButton: {
    backgroundColor: '#2842C4',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  exportButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  absenteesCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  absenteesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  absenteesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  absenteeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  absenteeInfo: {
    flex: 1,
  },
  absenteeName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  absenteeDate: {
    fontSize: 13,
    color: '#9ca3af',
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
});

export default StaffAnalytics;