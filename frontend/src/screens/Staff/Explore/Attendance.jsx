import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import CalendarIcon from '../../../assets/Staff/CalendarIcon';
import UserAvatarIcon from '../../../assets/Staff/UserAvatarIcon';

const Attendance = ({ navigation }) => {
  const API_URL = 'http://10.145.44.73:5000';

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [recentlyMarked, setRecentlyMarked] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const timeSlots = [
    { id: 1, start: '8:45 AM', end: '9:35 AM', startHour: 8, startMin: 45, endHour: 9, endMin: 35 },
    { id: 2, start: '9:35 AM', end: '10:25 AM', startHour: 9, startMin: 35, endHour: 10, endMin: 25 },
    { id: 3, start: '10:40 AM', end: '11:30 AM', startHour: 10, startMin: 40, endHour: 11, endMin: 30 },
    { id: 4, start: '11:30 AM', end: '12:20 PM', startHour: 11, startMin: 30, endHour: 12, endMin: 20 },
    { id: 5, start: '1:30 PM', end: '2:20 PM', startHour: 13, startMin: 30, endHour: 14, endMin: 20 },
    { id: 6, start: '2:20 PM', end: '3:10 PM', startHour: 14, startMin: 20, endHour: 15, endMin: 10 },
    { id: 7, start: '3:25 PM', end: '4:25 PM', startHour: 15, startMin: 25, endHour: 16, endMin: 25 },
    { id: 8, start: '4:25 PM', end: '5:15 PM', startHour: 16, startMin: 25, endHour: 17, endMin: 15 },
    { id: 9, start: '5:15 PM', end: '6:05 PM', startHour: 17, startMin: 15, endHour: 18, endMin: 5 },
    { id: 10, start: '6:05 PM', end: '6:55 PM', startHour: 18, startMin: 5, endHour: 18, endMin: 55 },
    { id: 11, start: '7:00 PM', end: '7:50 PM', startHour: 19, startMin: 0, endHour: 19, endMin: 50 },
    { id: 12, start: '7:50 PM', end: '8:40 PM', startHour: 19, startMin: 50, endHour: 20, endMin: 40 },
    { id: 13, start: '8:40 PM', end: '9:30 PM', startHour: 20, startMin: 40, endHour: 21, endMin: 30 },
    { id: 14, start: '9:30 PM', end: '10:20 PM', startHour: 21, startMin: 30, endHour: 22, endMin: 20 },
    { id: 15, start: '10:20 PM', end: '11:10 PM', startHour: 22, startMin: 20, endHour: 23, endMin: 10 },
    { id: 16, start: '11:10 PM', end: '12:00 AM', startHour: 23, startMin: 10, endHour: 0, endMin: 0 },
    { id: 17, start: '12:00 AM', end: '12:50 AM', startHour: 0, startMin: 0, endHour: 0, endMin: 50 },
    { id: 18, start: '12:50 AM', end: '1:40 AM', startHour: 0, startMin: 50, endHour: 1, endMin: 40 },
    { id: 19, start: '1:40 AM', end: '2:30 AM', startHour: 1, startMin: 40, endHour: 2, endMin: 30 },
    { id: 20, start: '2:30 AM', end: '3:20 AM', startHour: 2, startMin: 30, endHour: 3, endMin: 20 },
    { id: 21, start: '3:20 AM', end: '4:10 AM', startHour: 3, startMin: 20, endHour: 4, endMin: 10 },
    { id: 22, start: '4:10 AM', end: '5:00 AM', startHour: 4, startMin: 10, endHour: 5, endMin: 0 },
    { id: 23, start: '5:00 AM', end: '5:50 AM', startHour: 5, startMin: 0, endHour: 5, endMin: 50 },
    { id: 24, start: '5:50 AM', end: '6:40 AM', startHour: 5, startMin: 50, endHour: 6, endMin: 40 },
    { id: 25, start: '6:40 AM', end: '7:30 AM', startHour: 6, startMin: 40, endHour: 7, endMin: 30 },
    { id: 26, start: '7:30 AM', end: '8:20 AM', startHour: 7, startMin: 30, endHour: 8, endMin: 20 },
    { id: 27, start: '8:20 AM', end: '8:45 AM', startHour: 8, startMin: 20, endHour: 8, endMin: 45 },
  ];

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Automatically select the current time slot
  useEffect(() => {
    const currentHour = currentTime.getHours();
    const currentMin = currentTime.getMinutes();

    const activeSlot = timeSlots.find(slot => {
      const startTime = slot.startHour * 60 + slot.startMin;
      const endTime = slot.endHour * 60 + slot.endMin;
      const currentTimeInMin = currentHour * 60 + currentMin;

      return currentTimeInMin >= startTime && currentTimeInMin <= endTime;
    });

    if (activeSlot) {
      setSelectedTimeSlot(activeSlot);
    } else {
      setSelectedTimeSlot(timeSlots[0]);
    }
  }, [currentTime]);

  // Fetch recently marked attendance
  useEffect(() => {
    fetchRecentlyMarked();
  }, [selectedDate]);

  const fetchRecentlyMarked = async () => {
    try {
      setIsLoading(true);
      const formattedDate = selectedDate.toISOString().split('T')[0];
      
      const response = await fetch(`${API_URL}/api/attendance/recent?date=${formattedDate}`);
      const data = await response.json();
      
      if (data.success) {
        setRecentlyMarked(data.records);
      } else {
        console.error('Failed to fetch recent attendance:', data.message);
        setRecentlyMarked([]);
      }
      
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching recently marked:', error);
      setRecentlyMarked([]);
      setIsLoading(false);
    }
  };

  const onDateChange = (event, date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleGenerate = () => {
    if (selectedTimeSlot) {
      navigation.navigate('QRGenerate', {
        timeSlot: `${selectedTimeSlot.start} to ${selectedTimeSlot.end}`,
        date: selectedDate.toISOString().split('T')[0],
      });
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      month: '2-digit', 
      day: '2-digit', 
      year: '2-digit' 
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Attendance</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Time Slot and Generate Section */}
        <View style={styles.generateCard}>
          <View style={styles.timeSlotContainer}>
            <View style={styles.checkbox}>
              <Text style={styles.checkmark}>✓</Text>
            </View>
            <Text style={styles.timeSlotText}>
              {selectedTimeSlot ? `${selectedTimeSlot.start} to ${selectedTimeSlot.end}` : 'Select Time Slot'}
            </Text>
          </View>

          <TouchableOpacity 
            style={styles.generateButton}
            onPress={handleGenerate}
          >
            <Text style={styles.generateButtonText}>Generate</Text>
          </TouchableOpacity>
        </View>

        {/* Recently Marked Section */}
        <View style={styles.recentlyMarkedCard}>
          <View style={styles.recentlyMarkedHeader}>
            <Text style={styles.recentlyMarkedTitle}>Recently Marked</Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <CalendarIcon width={24} height={24} style={styles.calendarIcon} />
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onDateChange}
            />
          )}

          {isLoading ? (
            <Text style={styles.loadingText}>Loading...</Text>
          ) : recentlyMarked.length > 0 ? (
            recentlyMarked.map((item) => (
              <View key={item.id} style={styles.attendanceItem}>
                <View style={styles.avatar}>
                  {item.avatar ? (
                    <Image
                      source={{ uri: item.avatar }}
                      style={{ width: 40, height: 40, borderRadius: 20 }}
                    />
                  ) : (
                    <UserAvatarIcon width={32} height={32} />
                  )}
                </View>
                
                <View style={styles.attendanceInfo}>
                  <Text style={styles.attendanceName}>{item.name}</Text>
                  <Text style={styles.attendanceUserId}>{item.userId}</Text>
                </View>
                
                <View style={styles.attendanceTimeContainer}>
                  <Text style={styles.attendanceTime}>{item.time}</Text>
                  <Text style={styles.attendanceDate}>{item.date}</Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.noDataText}>No attendance marked yet</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2842C4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    paddingVertical: 15,
    marginLeft: 20,
  },
  scrollView: {
    flex: 1,
  },
  generateCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  timeSlotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  timeSlotText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  generateButton: {
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  recentlyMarkedCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  recentlyMarkedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  recentlyMarkedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  calendarIcon: {
    fontSize: 20,
  },
  attendanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  attendanceInfo: {
    flex: 1,
  },
  attendanceName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  attendanceUserId: {
    fontSize: 13,
    color: '#6B7280',
  },
  attendanceTimeContainer: {
    alignItems: 'flex-end',
  },
  attendanceTime: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  attendanceDate: {
    fontSize: 13,
    color: '#6B7280',
  },
  loadingText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
    paddingVertical: 20,
  },
  noDataText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
    paddingVertical: 20,
  },
});

export default Attendance;