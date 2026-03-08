import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

// TODO: Import your SVG icons here
import ProfileIcon from '../../../assets/Student/profile-xxhd.svg';
import VirtualIdIcon from '../../../assets/Student/virtual-id.svg';
import RewardIcon from '../../../assets/Student/reward.svg';
// Additional icons you may want to add:
import AttendanceIcon from '../../../assets/Student/attendance.svg';
import ResultsIcon from '../../../assets/Student/results.svg';
import AssignmentsIcon from '../../../assets/Student/assignments.svg';
import LibraryIcon from '../../../assets/Student/library.svg';
import FeeIcon from '../../../assets/Student/fee.svg';
import TimeTableIcon from '../../../assets/Student/timetable.svg';
import NotificationsIcon from '../../../assets/Student/notifications.svg';
import SettingsIcon from '../../../assets/Student/settings.svg';
import LogoutIcon from '../../../assets/Student/logout.svg';

const Profile = ({ navigation }) => {
  // TODO: Replace with actual data from backend
  const [userData, setUserData] = useState({
    name: 'STUDENT NAME',
    rollNumber: 'STU001',
    degree: 'B.Tech',
    branch: 'Computer Science',
    semester: '6th Semester',
    academicYear: '2024-25',
    profileImage: null,
    virtualId: null,
    rewardPoints: 0,
  });

  // TODO: Fetch user data from backend
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      // TODO: Replace with your API endpoint
      // const response = await fetch('YOUR_API_ENDPOINT/student/profile');
      // const data = await response.json();
      // setUserData(data);
      
      console.log('Fetch student data from backend');
    } catch (error) {
      console.error('Error fetching student data:', error);
    }
  };

  const handleVirtualIdPress = () => {
    // TODO: Navigate to Virtual ID screen or show details
    console.log('Virtual ID pressed');
    // navigation.navigate('VirtualId');
  };

  const handleRewardPointsPress = () => {
    // TODO: Navigate to Reward Points screen or show details
    console.log('Reward Points pressed');
    // navigation.navigate('RewardPoints');
  };

  const handleAttendancePress = () => {
    console.log('Attendance pressed');
    // navigation.navigate('Attendance');
  };

  const handleResultsPress = () => {
    console.log('Results pressed');
    // navigation.navigate('Results');
  };

  const handleAssignmentsPress = () => {
    console.log('Assignments pressed');
    // navigation.navigate('Assignments');
  };

  const handleTimeTablePress = () => {
    console.log('Time Table pressed');
    // navigation.navigate('TimeTable');
  };

  const handleLibraryPress = () => {
    console.log('Library pressed');
    // navigation.navigate('Library');
  };

  const handleFeeDetailsPress = () => {
    console.log('Fee Details pressed');
    // navigation.navigate('FeeDetails');
  };

  const handleNotificationsPress = () => {
    console.log('Notifications pressed');
    // navigation.navigate('Notifications');
  };

  const handleSettingsPress = () => {
    console.log('Settings pressed');
    // navigation.navigate('Settings');
  };

  const handleLogoutPress = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: async () => {
            try {
              // TODO: Call logout API and clear authentication
              // await fetch('YOUR_API_ENDPOINT/auth/logout', { method: 'POST' });
              // await AsyncStorage.clear();
              
              console.log('Logout confirmed');
              
              // Navigate to Login screen and reset navigation stack
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            } catch (error) {
              console.error('Error logging out:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2842C4" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            {userData.profileImage ? (
              <Image 
                source={{ uri: userData.profileImage }} 
                style={styles.profileImage}
              />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <ProfileIcon width={90} height={90} fill="#FFFFFF" />
              </View>
            )}
          </View>
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userRollNumber}>Roll No: {userData.rollNumber}</Text>
          <View style={styles.userInfoRow}>
            <Text style={styles.userInfoLabel}>{userData.degree}</Text>
            <Text style={styles.userInfoSeparator}>•</Text>
            <Text style={styles.userInfoLabel}>{userData.branch}</Text>
          </View>
          <Text style={styles.userSemester}>{userData.semester}</Text>
        </View>

        {/* Basic Details Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Details</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleVirtualIdPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                <VirtualIdIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>My Virtual ID</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Academic Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Academic</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleAttendancePress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with AttendanceIcon */}
                <AttendanceIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Attendance</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleResultsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with ResultsIcon */}
                <ResultsIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Results & Marks</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleAssignmentsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with AssignmentsIcon */}
                <AssignmentsIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Assignments</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleTimeTablePress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with TimeTableIcon */}
                <TimeTableIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Time Table</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Resources Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resources</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleLibraryPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with LibraryIcon */}
                <LibraryIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Library</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Finance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Finance</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleFeeDetailsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with FeeIcon */}
                <FeeIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Fee Details</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Reward Points Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleRewardPointsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                <RewardIcon width={24} height={24} />
              </View>
              <View style={styles.menuItemTextContainer}>
                <Text style={styles.menuItemText}>My Reward Points</Text>
                <Text style={styles.rewardPointsValue}>{userData.rewardPoints} Points</Text>
              </View>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Other Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleNotificationsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with NotificationsIcon */}
                <NotificationsIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Notifications</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleSettingsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with SettingsIcon */}
                <SettingsIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Settings</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, styles.logoutItem]}
            onPress={handleLogoutPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFEBEE' }]}>
                {/* TODO: Replace with LogoutIcon */}
                <LogoutIcon width={22} height={22} />
              </View>
              <Text style={[styles.menuItemText, styles.logoutText]}>Logout</Text>
            </View>
            <Text style={[styles.chevron, styles.logoutChevron]}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    backgroundColor: '#2842C4',
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  profileImageContainer: {
    marginBottom: 16,
  },
  profileImagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8EAFF',
    borderWidth: 3,
    borderColor: '#2842C4',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#2842C4',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2842C4',
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  userRollNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    textAlign: 'center',
    marginBottom: 8,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  userInfoLabel: {
    fontSize: 14,
    color: '#999999',
    fontWeight: '400',
  },
  userInfoSeparator: {
    fontSize: 14,
    color: '#999999',
    marginHorizontal: 8,
  },
  userSemester: {
    fontSize: 13,
    color: '#999999',
    fontWeight: '400',
    marginTop: 4,
  },
  section: {
    marginTop: 8,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2842C4',
    marginBottom: 12,
    paddingLeft: 4,
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconEmoji: {
    fontSize: 20,
  },
  menuItemTextContainer: {
    flex: 1,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  rewardPointsValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2842C4',
    marginTop: 2,
  },
  chevron: {
    fontSize: 28,
    color: '#CCCCCC',
    fontWeight: '300',
  },
  logoutItem: {
    // Optional: Add border for emphasis
  },
  logoutText: {
    color: '#D32F2F',
  },
  logoutChevron: {
    color: '#D32F2F',
  },
  bottomSpacing: {
    height: 24,
  },
});

export default Profile;