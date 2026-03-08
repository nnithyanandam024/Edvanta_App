import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';

// PLACEHOLDER: Import your SVG components here
// import CheckmarkIcon from './assets/CheckmarkIcon';
// import UserIcon from './assets/UserIcon';

const ParentHome = () => {
  // BACKEND INTEGRATION: State for parent user data
  const [userData, setUserData] = useState({
    name: 'User',
    role: 'Parent',
    childName: '',
    // Add more parent-specific fields as needed
  });

  // BACKEND INTEGRATION: State for attendance statistics
  const [attendanceStats, setAttendanceStats] = useState({
    overallPercentage: 0,
    present: 0,
    absent: 0,
    onDuty: 0,
  });

  // BACKEND INTEGRATION: State for pending actions/notifications
  const [pendingActions, setPendingActions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // BACKEND INTEGRATION: Fetch parent user data and attendance stats
  useEffect(() => {
    fetchUserData();
    fetchAttendanceStats();
    fetchPendingActions();
  }, []);

  const fetchUserData = async () => {
    try {
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/parent/profile');
      // const data = await response.json();
      // setUserData(data);
      
      // Mock data for now
      setUserData({ 
        name: 'User',
        role: 'Parent',
        childName: 'Student Name'
      });
    } catch (error) {
      console.error('Error fetching parent user data:', error);
    }
  };

  const fetchAttendanceStats = async () => {
    try {
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/parent/attendance-stats');
      // const data = await response.json();
      // setAttendanceStats(data);
      
      // Mock data for now
      setAttendanceStats({
        overallPercentage: 90.45,
        present: 23,
        absent: 320,
        onDuty: 5,
      });
    } catch (error) {
      console.error('Error fetching attendance stats:', error);
    }
  };

  const fetchPendingActions = async () => {
    try {
      setIsLoading(true);
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/parent/pending-actions');
      // const data = await response.json();
      // setPendingActions(data);
      
      // Mock data - empty array means no pending actions
      setPendingActions([]);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching pending actions:', error);
      setIsLoading(false);
    }
  };

  // BACKEND INTEGRATION: Handle refresh/pull-to-refresh
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    Promise.all([
      fetchUserData(), 
      fetchAttendanceStats(), 
      fetchPendingActions()
    ]).then(() => {
      setRefreshing(false);
    });
  }, []);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {/* PLACEHOLDER: Replace with your UserIcon SVG */}
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Hi {userData.name},</Text>
            <Text style={styles.subGreeting}>Here's your dashboard overview</Text>
          </View>
        </View>
      </View>

      {/* Overall Attendance Card */}
      <View style={styles.attendanceCard}>
        <View style={styles.attendanceHeader}>
          <Text style={styles.attendanceLabel}>Overall{'\n'}Attendance</Text>
          <Text style={styles.attendancePercentage}>
            {attendanceStats.overallPercentage.toFixed(2)}%
          </Text>
        </View>

        {/* Attendance Statistics Row */}
        <View style={styles.statsRow}>
          {/* Present Card */}
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{attendanceStats.present}</Text>
            <Text style={styles.statLabel}>Present</Text>
          </View>

          {/* Absent Card */}
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{attendanceStats.absent}</Text>
            <Text style={styles.statLabel}>Absent</Text>
          </View>

          {/* OD Card */}
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{attendanceStats.onDuty}</Text>
            <Text style={styles.statLabel}>OD</Text>
          </View>
        </View>
      </View>

      {/* Status Card */}
      <View style={styles.statusCard}>
        {/* PLACEHOLDER: Replace with your Checkmark SVG */}
        <View style={styles.checkmarkContainer}>
          <Text style={styles.checkmarkIcon}>✓</Text>
        </View>
        
        <Text style={styles.statusTitle}>All Caught Up</Text>
        <Text style={styles.statusMessage}>
          No pending actions require your attention at this time.
        </Text>
      </View>

      {/* BACKEND INTEGRATION: Conditional rendering for pending actions */}
      {pendingActions.length > 0 && (
        <View style={styles.actionsContainer}>
          <Text style={styles.actionsTitle}>Pending Actions</Text>
          {pendingActions.map((action, index) => (
            <View key={index} style={styles.actionItem}>
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>{action.title}</Text>
                {action.description && (
                  <Text style={styles.actionDescription}>{action.description}</Text>
                )}
                {action.type && (
                  <View style={styles.actionTypeBadge}>
                    <Text style={styles.actionTypeText}>{action.type}</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* BACKEND INTEGRATION: Add more dashboard sections here */}
      {/* Example sections for parent:
          - Recent attendance history
          - Upcoming events
          - School announcements
          - Fee payment status
          - Teacher remarks/notes
          - Academic performance summary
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
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    fontSize: 24,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  subGreeting: {
    fontSize: 14,
    color: '#E0E7FF',
  },
  attendanceCard: {
    backgroundColor: '#E8EEFF',
    margin: 20,
    marginBottom: 10,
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
  attendanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  attendanceLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    lineHeight: 22,
  },
  attendancePercentage: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2842C4',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 10,
    padding: 30,
    borderRadius: 12,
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
  checkmarkContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0F9FF',
    borderWidth: 2,
    borderColor: '#BFDBFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkmarkIcon: {
    fontSize: 32,
    color: '#2563EB',
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 10,
  },
  statusMessage: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  actionsContainer: {
    margin: 20,
    marginTop: 0,
  },
  actionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  actionItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  actionTypeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
    backgroundColor: '#E0E7FF',
  },
  actionTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2842C4',
    textTransform: 'uppercase',
  },
});

export default ParentHome;