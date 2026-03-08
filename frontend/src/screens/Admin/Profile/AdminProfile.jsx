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
// import ProfileIcon from '../../../assets/Admin/profile-xxhd.svg';
import VirtualIdIcon from '../../../assets/Admin/virtual-id.svg';
import StaffManagementIcon from '../../../assets/Admin/staff-management.svg';
import StudentManagementIcon from '../../../assets/Admin/student-management.svg';
import AttendanceIcon from '../../../assets/Admin/Attendance-Profile.svg';
import ReportsIcon from '../../../assets/Admin/Reports-Profile.svg';
import AnnouncementsIcon from '../../../assets/Admin/Announcements-Profile.svg';
import DocumentsIcon from '../../../assets/Admin/Document-Profile.svg';
import SettingsIcon from '../../../assets/Admin/Setting-Profile.svg';
import LogoutIcon from '../../../assets/Admin/LogOut.svg';

const AdminProfile = ({ navigation }) => {
  // TODO: Replace with actual data from backend
  const [userData, setUserData] = useState({
    name: 'ADMIN NAME',
    designation: 'Administrator',
    adminId: 'ADM001',
    institution: 'Institution Name',
    profileImage: null, // Add profile image URL from backend
  });

  // TODO: Fetch user data from backend
  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      // TODO: Replace with your API endpoint
      // const response = await fetch('YOUR_API_ENDPOINT/admin/profile');
      // const data = await response.json();
      // setUserData(data);
      
      console.log('Fetch admin data from backend');
    } catch (error) {
      console.error('Error fetching admin data:', error);
    }
  };

  const handleVirtualIdPress = () => {
    // TODO: Navigate to Virtual ID screen or show details
    console.log('Virtual ID pressed');
  };

  const handleStaffManagementPress = () => {
    // TODO: Navigate to Staff Management screen
    console.log('Staff Management pressed');
  };

  const handleStudentManagementPress = () => {
    // TODO: Navigate to Student Management screen
    console.log('Student Management pressed');
  };

  const handleAttendancePress = () => {
    // TODO: Navigate to Attendance Management screen
    console.log('Attendance Management pressed');
  };

  const handleReportsPress = () => {
    // TODO: Navigate to Reports screen
    console.log('Reports pressed');
  };

  const handleAnnouncementsPress = () => {
    // TODO: Navigate to Announcements screen
    console.log('Announcements pressed');
  };

  const handleDocumentsPress = () => {
    // TODO: Navigate to Documents screen
    console.log('Documents pressed');
  };

  const handleSettingsPress = () => {
    // TODO: Navigate to Settings screen
    console.log('Settings pressed');
  };

  const handleLogoutPress = () => {
    // Logout functionality with proper navigation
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
                {/* TODO: Replace with ProfileIcon SVG */}
                <Text style={styles.profilePlaceholderText}>
                  {userData.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userDesignation}>{userData.designation}</Text>
          <View style={styles.userInfoRow}>
            <Text style={styles.userInfoLabel}>ID: {userData.adminId}</Text>
            <Text style={styles.userInfoSeparator}>•</Text>
            <Text style={styles.userInfoLabel}>{userData.institution}</Text>
          </View>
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
                {/* TODO: Replace with VirtualIdIcon SVG */}
                <VirtualIdIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>My Virtual ID</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Management</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleStaffManagementPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with StaffManagementIcon SVG */}
                <StaffManagementIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>Staff Management</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleStudentManagementPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with StudentManagementIcon SVG */}
                <StudentManagementIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>Student Management</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleAttendancePress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with AttendanceIcon SVG */}
                <AttendanceIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>Attendance Management</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Reports & Communication Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reports & Communication</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleReportsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with ReportsIcon SVG */}
                <ReportsIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>Reports</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleAnnouncementsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with AnnouncementsIcon SVG */}
                <AnnouncementsIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>Announcements</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Other Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleDocumentsPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                {/* TODO: Replace with DocumentsIcon SVG */}
                <DocumentsIcon width={20} height={20} />
              </View>
              <Text style={styles.menuItemText}>Documents</Text>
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
                {/* TODO: Replace with SettingsIcon SVG */}
                <SettingsIcon width={20} height={20} />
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
                {/* TODO: Replace with LogoutIcon SVG */}
                <LogoutIcon width={20} height={20} />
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
    backgroundColor: '#2842C4',
    borderWidth: 3,
    borderColor: '#2842C4',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profilePlaceholderText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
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
  userDesignation: {
    fontSize: 16,
    fontWeight: '500',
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
  iconPlaceholder: {
    fontSize: 20,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
  },
  chevron: {
    fontSize: 28,
    color: '#CCCCCC',
    fontWeight: '300',
  },
  logoutItem: {
    // borderWidth: 1,
    // borderColor: '#FFCDD2',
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

export default AdminProfile;