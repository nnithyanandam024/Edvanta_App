import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';

// PLACEHOLDER: Import your SVG components here
// import CheckmarkIcon from './assets/CheckmarkIcon';
// import UserIcon from './assets/UserIcon';

const AdminHome = () => {
  // BACKEND INTEGRATION: State for admin user data
  const [userData, setUserData] = useState({
    name: 'User',
    role: 'Admin',
    // Add more admin-specific fields as needed
  });

  // BACKEND INTEGRATION: State for dashboard statistics
  const [stats, setStats] = useState({
    totalStaff: 0,
    totalStudents: 0,
    absentToday: 0,
  });

  // BACKEND INTEGRATION: State for pending actions/notifications
  const [pendingActions, setPendingActions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // BACKEND INTEGRATION: Fetch admin user data and dashboard stats
  useEffect(() => {
    fetchUserData();
    fetchDashboardStats();
    fetchPendingActions();
  }, []);

  const fetchUserData = async () => {
    try {
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/admin/profile');
      // const data = await response.json();
      // setUserData(data);
      
      // Mock data for now
      setUserData({ 
        name: 'User',
        role: 'Admin'
      });
    } catch (error) {
      console.error('Error fetching admin user data:', error);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/admin/dashboard-stats');
      // const data = await response.json();
      // setStats(data);
      
      // Mock data for now
      setStats({
        totalStaff: 23,
        totalStudents: 320,
        absentToday: 5,
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const fetchPendingActions = async () => {
    try {
      setIsLoading(true);
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/admin/pending-actions');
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
      fetchDashboardStats(), 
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

      {/* Statistics Cards */}
      <View style={styles.statsContainer}>
        {/* Staff Card */}
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalStaff}</Text>
          <Text style={styles.statLabel}>Staffs</Text>
        </View>

        {/* Students Card */}
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalStudents}</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>

        {/* Absent Card */}
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.absentToday}</Text>
          <Text style={styles.statLabel}>Absent</Text>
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
            <TouchableOpacity key={index} style={styles.actionItem}>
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
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* BACKEND INTEGRATION: Add more dashboard sections here */}
      {/* Example sections for admin:
          - Recent activities
          - Approval requests
          - System notifications
          - Reports overview
          - Quick actions
          - Announcements management
      */}

      {/* BACKEND INTEGRATION: Quick Actions Section (Optional) */}
      {/* Uncomment and customize as needed
      <View style={styles.quickActionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionText}>Add Staff</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionText}>Add Student</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionText}>View Reports</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionText}>Announcements</Text>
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  statCard: {
    backgroundColor: '#E8EEFF',
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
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

export default AdminHome;