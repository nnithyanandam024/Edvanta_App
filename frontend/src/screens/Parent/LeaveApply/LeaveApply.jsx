import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  RefreshControl,
} from 'react-native';

// PLACEHOLDER: Import your SVG components here
// import CalendarIcon from './assets/CalendarIcon';
// import UserIcon from './assets/UserIcon';

const LeaveApply = ({ navigation }) => {
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // BACKEND INTEGRATION: Fetch leave history
  useEffect(() => {
    fetchLeaveHistory();
  }, []);

  const fetchLeaveHistory = async () => {
    try {
      setIsLoading(true);
      // PLACEHOLDER: Replace with your API endpoint
      // const response = await fetch('YOUR_API_URL/leave/history');
      // const data = await response.json();
      // setLeaveHistory(data);
      
      // Mock data for now
      setLeaveHistory([
        {
          id: 1,
          date: '12/08/23',
          name: 'Ram Kumar',
          rollNumber: '7R23CS007',
          duration: '20/08/24 - 23/08/24',
          reason: 'Due to Heavy fever I\'m unable to attend the class. Due to Heavy fever I\'m unable to attend the class',
          status: 'Pending',
          leaveType: 'Sick Leave',
        },
        {
          id: 2,
          date: '12/08/23',
          name: 'Ram Kumar',
          rollNumber: '7R23CS007',
          duration: '20/08/24 - 23/08/24',
          reason: 'Due to Heavy fever I\'m unable to attend the class. Due to Heavy fever I\'m unable to attend the class',
          status: 'Approved',
          leaveType: 'Sick Leave',
        },
        {
          id: 3,
          date: '10/08/23',
          name: 'Ram Kumar',
          rollNumber: '7R23CS007',
          duration: '20/08/24 - 23/08/24',
          reason: 'Due to Heavy fever I\'m unable to attend the class. Due to Heavy fever I\'m unable to attend the class',
          status: 'Approved',
          leaveType: 'Sick Leave',
        },
        {
          id: 4,
          date: '08/08/23',
          name: 'Ram Kumar',
          rollNumber: '7R23CS007',
          duration: '20/08/24 - 23/08/24',
          reason: 'Due to Heavy fever I\'m unable to attend the class. Due to Heavy fever I\'m unable to attend the class',
          status: 'Cancelled',
          leaveType: 'Sick Leave',
        },
      ]);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching leave history:', error);
      setIsLoading(false);
    }
  };

  // BACKEND INTEGRATION: Handle refresh/pull-to-refresh
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchLeaveHistory().then(() => {
      setRefreshing(false);
    });
  }, []);

  const handleNewRequest = () => {
    navigation.navigate('LeaveForm');
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return '#FFA500';
      case 'approved':
        return '#4CAF50';
      case 'cancelled':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'approved':
        return '✓';
      case 'cancelled':
        return '✗';
      default:
        return '●';
    }
  };

  // Group leave history by date
  const groupedHistory = leaveHistory.reduce((groups, item) => {
    const date = item.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(item);
    return groups;
  }, {});

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Leave Apply</Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.content}>
          {/* New Request Button */}
          <TouchableOpacity 
            style={styles.newRequestButton}
            onPress={handleNewRequest}
          >
            <Text style={styles.newRequestText}>+ New Request</Text>
          </TouchableOpacity>

          {/* Recent History Section */}
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Recent History</Text>
            {/* PLACEHOLDER: Replace with your CalendarIcon SVG */}
            <View style={styles.calendarIcon}>
              <Text style={styles.iconText}>📅</Text>
            </View>
          </View>

          {/* Leave History Cards */}
          {Object.keys(groupedHistory).map((date, index) => (
            <View key={index}>
              <Text style={styles.dateLabel}>{date}</Text>
              {groupedHistory[date].map((item) => (
                <View key={item.id} style={styles.leaveCard}>
                  {/* User Info */}
                  <View style={styles.userInfo}>
                    {/* PLACEHOLDER: Replace with your UserIcon SVG */}
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>👤</Text>
                    </View>
                    <View style={styles.userDetails}>
                      <Text style={styles.userName}>{item.name}</Text>
                      <Text style={styles.rollNumber}>{item.rollNumber}</Text>
                    </View>
                    <View style={styles.statusContainer}>
                      <View style={styles.statusBadge}>
                        <Text style={[styles.statusDot, { color: getStatusColor(item.status) }]}>
                          {getStatusIcon(item.status)}
                        </Text>
                        <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                          {item.status}
                        </Text>
                      </View>
                      {item.leaveType && (
                        <View style={styles.leaveTypeBadge}>
                          <Text style={[styles.leaveTypeText, { color: getStatusColor(item.status) }]}>
                            {item.leaveType}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>

                  {/* Duration */}
                  <Text style={styles.duration}>📅 {item.duration}</Text>

                  {/* Reason */}
                  <View style={styles.reasonContainer}>
                    <Text style={styles.reasonText} numberOfLines={2}>
                      {item.reason}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ))}

          {/* BACKEND INTEGRATION: Empty state when no history */}
          {leaveHistory.length === 0 && !isLoading && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No leave history found</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  newRequestButton: {
    backgroundColor: '#2842C4',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2842C4',
  },
  newRequestText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  calendarIcon: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
    marginTop: 8,
  },
  leaveCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    fontSize: 20,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  rollNumber: {
    fontSize: 12,
    color: '#999',
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusDot: {
    fontSize: 10,
    marginRight: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  leaveTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leaveTypeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  duration: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  reasonContainer: {
    borderLeftWidth: 3,
    borderLeftColor: '#E0E0E0',
    paddingLeft: 12,
  },
  reasonText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default LeaveApply;