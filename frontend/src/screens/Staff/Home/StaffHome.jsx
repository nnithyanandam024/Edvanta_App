import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';

// PLACEHOLDER: Import your SVG components here
// import CheckmarkIcon from './assets/CheckmarkIcon';
// import UserIcon from './assets/UserIcon';

const StaffHome = () => {
  // BACKEND INTEGRATION: State for staff user data
  const [userData, setUserData] = useState({
    name: 'User',
    role: 'Staff',
    department: '',
    // Add more staff-specific fields as needed
  });

  // BACKEND INTEGRATION: State for pending tasks/notifications
  const [pendingTasks, setPendingTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // BACKEND INTEGRATION: Fetch staff user data and pending tasks
  useEffect(() => {
    fetchUserData();
    fetchPendingTasks();
  }, []);

  const fetchUserData = async () => {
    try {
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/staff/profile');
      // const data = await response.json();
      // setUserData(data);
      
      // Mock data for now
      setUserData({ 
        name: 'User',
        role: 'Staff',
        department: 'Administration'
      });
    } catch (error) {
      console.error('Error fetching staff user data:', error);
    }
  };

  const fetchPendingTasks = async () => {
    try {
      setIsLoading(true);
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/staff/pending-tasks');
      // const data = await response.json();
      // setPendingTasks(data);
      
      // Mock data - empty array means no pending tasks
      setPendingTasks([]);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching pending tasks:', error);
      setIsLoading(false);
    }
  };

  // BACKEND INTEGRATION: Handle refresh/pull-to-refresh
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    Promise.all([fetchUserData(), fetchPendingTasks()]).then(() => {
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

      {/* BACKEND INTEGRATION: Conditional rendering for pending tasks */}
      {pendingTasks.length > 0 && (
        <View style={styles.tasksContainer}>
          <Text style={styles.tasksTitle}>Pending Tasks</Text>
          {pendingTasks.map((task, index) => (
            <TouchableOpacity key={index} style={styles.taskItem}>
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                {task.description && (
                  <Text style={styles.taskDescription}>{task.description}</Text>
                )}
                {task.priority && (
                  <View style={[
                    styles.priorityBadge,
                    task.priority === 'high' && styles.priorityHigh,
                    task.priority === 'medium' && styles.priorityMedium,
                    task.priority === 'low' && styles.priorityLow,
                  ]}>
                    <Text style={styles.priorityText}>{task.priority}</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* BACKEND INTEGRATION: Add more dashboard sections here */}
      {/* Example sections for staff:
          - Recent activities
          - Attendance management
          - Leave requests
          - Announcements
          - Reports
          - Quick actions
      */}

      {/* BACKEND INTEGRATION: Quick Actions Section (Optional) */}
      {/* Uncomment and customize as needed
      <View style={styles.quickActionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionText}>Mark Attendance</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionText}>View Schedule</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  statusCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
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
  tasksContainer: {
    margin: 20,
    marginTop: 0,
  },
  tasksTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  taskItem: {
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
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  taskDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
  },
  priorityHigh: {
    backgroundColor: '#FEE2E2',
  },
  priorityMedium: {
    backgroundColor: '#FEF3C7',
  },
  priorityLow: {
    backgroundColor: '#DBEAFE',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  // Optional: Quick Actions Section Styles
  quickActionsContainer: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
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
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
});

export default StaffHome;