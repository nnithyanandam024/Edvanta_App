import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

// Placeholder for SVG imports
import MentorIcon from '../../../assets/Admin/Mentor.svg';
import StudentIcon from '../../../assets/Admin/Student.svg';
import MaterialsIcon from '../../../assets/Admin/Materials.svg';
import LogsIcon from '../../../assets/Admin/Logs.svg';
import ScheduleIcon from '../../../assets/Admin/Schedule.svg';
import EventsIcon from '../../../assets/Admin/Events.svg';
import CalendarIcon from '../../../assets/Admin/Calendar.svg';
import RequestIcon from '../../../assets/Admin/Request.svg';
import EnrollmentIcon from '../../../assets/Admin/Enrollment.svg';

const CurriculamHome = ({ navigation }) => {
  const [userRole, setUserRole] = useState(null);

  // BACKEND INTEGRATION POINT
  const fetchUserRole = async () => {
    try {
      // TODO: Replace with actual API call to get user role/permissions
      // const response = await fetch('YOUR_API_ENDPOINT/user/role');
      // const data = await response.json();
      // setUserRole(data.role);
      
      // Demo: Set default role
      setUserRole('admin'); // Could be 'admin', 'teacher', 'student', etc.
      
    } catch (error) {
      console.error('Error fetching user role:', error);
      Alert.alert('Error', 'Failed to fetch user permissions');
    }
  };

  useEffect(() => {
    fetchUserRole();
  }, []);

  // BACKEND INTEGRATION POINT
  const handleActivityPress = async (activityName, route) => {
    try {
      // TODO: Log activity access for analytics
      // await fetch('YOUR_API_ENDPOINT/log-activity', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     activity: activityName, 
      //     timestamp: new Date().toISOString() 
      //   }),
      // });

      console.log(`Accessing: ${activityName}`);
      
      // Navigate to respective screen
      if (navigation && route) {
        navigation.navigate(route);
      } else {
        Alert.alert(
          activityName,
          `Navigating to ${activityName} screen`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error handling activity press:', error);
    }
  };

  const activities = [
    {
      id: 1,
      name: 'Mentor',
      icon: MentorIcon,
      route: 'MentorScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 2,
      name: 'Student',
      icon: StudentIcon,
      route: 'StudentScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 3,
      name: 'Materials',
      icon: MaterialsIcon,
      route: 'MaterialsScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 4,
      name: 'Logs',
      icon: LogsIcon,
      route: 'LogsScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 5,
      name: 'Schedule',
      icon: ScheduleIcon,
      route: 'ScheduleScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 6,
      name: 'Events',
      icon: EventsIcon,
      route: 'EventsScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 7,
      name: 'Calendar',
      icon: CalendarIcon,
      route: 'CalendarScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 8,
      name: 'Request',
      icon: RequestIcon,
      route: 'RequestScreen',
      backgroundColor: '#e5e7eb',
    },
    {
      id: 9,
      name: 'Enrollment',
      icon: EnrollmentIcon,
      route: 'Enrollment',
      backgroundColor: '#e5e7eb',
      fullWidth: true,
    },
  ];

  const renderActivityCard = (activity) => {
    const isFullWidth = activity.fullWidth;
    const IconComponent = activity.icon;

    return (
      <TouchableOpacity
        key={activity.id}
        style={[
          styles.activityCard,
          isFullWidth && styles.activityCardFull,
          { backgroundColor: activity.backgroundColor },
        ]}
        onPress={() => handleActivityPress(activity.name, activity.route)}
        activeOpacity={0.7}
      >
        <View style={styles.iconContainer}>
          <IconComponent width={56} height={56} />
        </View>
        <Text style={styles.activityName}>{activity.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Curriculam</Text>
          <Text style={styles.headerSubtitle}>Choose your Activity</Text>
        </View>
      </View>

      {/* Activities Grid */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {activities.map((activity) => renderActivityCard(activity))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: '#ffffff',
    fontSize: 14,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  activityCard: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: '#e5e7eb',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  activityCardFull: {
    width: '100%',
    aspectRatio: 2.2,
  },
  iconContainer: {
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
  },
});

export default CurriculamHome;