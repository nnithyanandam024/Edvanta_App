import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

// PLACEHOLDER: Import your SVG components here
// import CalendarIcon from '../../../assets/Parent/CalendarIcon';
// import AcademicProgressIcon from '../../../assets/Parent/AcademicProgressIcon';
// import BusIcon from '../../../assets/Parent/BusIcon';

// PLACEHOLDER: Import your navigation screens here
// import CalendarScreen from './CalendarScreen';
// import AcademicProgressScreen from './AcademicProgressScreen';
// import TransportPassScreen from './TransportPassScreen';

const ParentExplore = ({ navigation }) => {
  // BACKEND INTEGRATION: State for parent activities data
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // BACKEND INTEGRATION: Fetch available parent activities
  useEffect(() => {
    fetchParentActivities();
  }, []);

  const fetchParentActivities = async () => {
    try {
      setIsLoading(true);
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/parent/activities');
      // const data = await response.json();
      // setActivities(data);
      
      // Mock data for now
      setActivities([
        { id: 1, name: 'Calendar', category: 'Attendance', enabled: true },
        { id: 2, name: 'Academic Progress', category: 'Attendance', enabled: true },
        { id: 3, name: 'Transport Pass', category: 'Transport', enabled: true },
      ]);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching parent activities:', error);
      setIsLoading(false);
    }
  };

  // BACKEND INTEGRATION: Handle activity navigation
  const handleActivityPress = (activityName) => {
    // PLACEHOLDER: Replace with your navigation logic
    switch (activityName) {
      case 'Calendar':
        navigation.navigate('ParentCalendar');
        console.log('Navigate to Calendar');
        break;
      case 'Academic Progress':
        navigation.navigate('AcademicProgress');
        console.log('Navigate to Academic Progress');
        break;
      case 'Transport Pass':
        navigation.navigate('ParentTransportPass');
        console.log('Navigate to Transport Pass');
        break;
      default:
        console.log('Unknown activity');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
        <Text style={styles.headerSubtitle}>Choose your Activity</Text>
      </View>

      {/* Attendance Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Attendance</Text>
        
        <View style={styles.cardRow}>
          {/* Calendar Card */}
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => handleActivityPress('Calendar')}
            >
              {/* PLACEHOLDER: Replace with your CalendarIcon SVG */}
              <View style={styles.iconPlaceholder}>
                <Text style={styles.iconText}>📅</Text>
              </View>
            </TouchableOpacity>
            
            <Text style={styles.cardTitle}>Calendar</Text>
            
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => handleActivityPress('Calendar')}
            >
              <Text style={styles.exploreButtonText}>Explore ›</Text>
            </TouchableOpacity>
          </View>

          {/* Academic Progress Card */}
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => handleActivityPress('Academic Progress')}
            >
              {/* PLACEHOLDER: Replace with your AcademicProgressIcon SVG */}
              <View style={styles.iconPlaceholder}>
                <Text style={styles.iconText}>📋</Text>
              </View>
            </TouchableOpacity>
            
            <Text style={styles.cardTitle}>Academic Progress</Text>
            
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => handleActivityPress('Academic Progress')}
            >
              <Text style={styles.exploreButtonText}>Explore ›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Transport Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Transport</Text>
        
        <View style={styles.cardRow}>
          {/* Transport Pass Card */}
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => handleActivityPress('Transport Pass')}
            >
              {/* PLACEHOLDER: Replace with your BusIcon SVG */}
              <View style={styles.iconPlaceholder}>
                <Text style={styles.iconText}>🚌</Text>
              </View>
            </TouchableOpacity>
            
            <Text style={styles.cardTitle}>Transport Pass</Text>
            
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => handleActivityPress('Transport Pass')}
            >
              <Text style={styles.exploreButtonText}>Explore ›</Text>
            </TouchableOpacity>
          </View>

          {/* Empty placeholder for grid alignment */}
          <View style={styles.cardPlaceholder} />
        </View>
      </View>

      {/* BACKEND INTEGRATION: Add more activity sections dynamically */}
      {/* You can map through categories and render cards dynamically based on parent permissions */}
      {/* Example sections for parents:
          - Academic Section: Grades, Assignments, Exam Schedule
          - Communication: Messages, Announcements, Teacher Contact
          - Finance: Fee Payment, Payment History
          - Events: School Calendar, Holiday List
          - Library: Book Issues, Fines
          - Health: Medical Records, Vaccination Status
      */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#E0E7FF',
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardPlaceholder: {
    width: '48%',
  },
  iconButton: {
    marginBottom: 15,
  },
  iconPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0F9FF',
    borderWidth: 2,
    borderColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 28,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 12,
    minHeight: 36,
  },
  exploreButton: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  exploreButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#2563EB',
  },
});

export default ParentExplore;