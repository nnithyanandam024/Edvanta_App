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
import ProfileIcon from '../../../assets/Parent/profile-xxhd.svg';
import ChildrenIcon from '../../../assets/Parent/children.svg';
import AttendanceIcon from '../../../assets/Parent/attendance.svg';
import ResultsIcon from '../../../assets/Parent/results.svg';
import AssignmentsIcon from '../../../assets/Parent/assignments.svg';
import FeeIcon from '../../../assets/Parent/fee.svg';
import TimeTableIcon from '../../../assets/Parent/timetable.svg';
import CommunicationIcon from '../../../assets/Parent/communication.svg';
import NotificationsIcon from '../../../assets/Parent/notifications.svg';
import ReportsIcon from '../../../assets/Parent/reports.svg';
import SettingsIcon from '../../../assets/Parent/settings.svg';
import LogoutIcon from '../../../assets/Parent/logout.svg';

const ParentProfile = ({ navigation }) => {
  // TODO: Replace with actual data from backend
  const [parentData, setParentData] = useState({
    name: 'PARENT NAME',
    email: 'parent@example.com',
    phone: '+91 1234567890',
    relationship: 'Father/Mother/Guardian',
    profileImage: null,
    children: [
      {
        id: 1,
        name: 'Child Name 1',
        rollNumber: 'STU001',
        class: '10th Grade',
        section: 'A',
      },
      {
        id: 2,
        name: 'Child Name 2',
        rollNumber: 'STU002',
        class: '8th Grade',
        section: 'B',
      },
    ],
  });

  const [selectedChild, setSelectedChild] = useState(null);

  // TODO: Fetch parent data from backend
  useEffect(() => {
    fetchParentData();
  }, []);

  const fetchParentData = async () => {
    try {
      // TODO: Replace with your API endpoint
      // const response = await fetch('YOUR_API_ENDPOINT/parent/profile');
      // const data = await response.json();
      // setParentData(data);
      // if (data.children && data.children.length > 0) {
      //   setSelectedChild(data.children[0]);
      // }
      
      console.log('Fetch parent data from backend');
      
      // Set default selected child
      if (parentData.children && parentData.children.length > 0) {
        setSelectedChild(parentData.children[0]);
      }
    } catch (error) {
      console.error('Error fetching parent data:', error);
    }
  };

  const handleChildrenPress = () => {
    // TODO: Navigate to Children List screen
    console.log('Children list pressed');
    // navigation.navigate('ChildrenList');
  };

  const handleAttendancePress = () => {
    if (!selectedChild) {
      Alert.alert('No Child Selected', 'Please select a child first.');
      return;
    }
    console.log('Attendance pressed for child:', selectedChild.name);
    // TODO: Navigate to Attendance screen with child data
    // navigation.navigate('ChildAttendance', { childId: selectedChild.id });
  };

  const handleResultsPress = () => {
    if (!selectedChild) {
      Alert.alert('No Child Selected', 'Please select a child first.');
      return;
    }
    console.log('Results pressed for child:', selectedChild.name);
    // TODO: Navigate to Results screen with child data
    // navigation.navigate('ChildResults', { childId: selectedChild.id });
  };

  const handleAssignmentsPress = () => {
    if (!selectedChild) {
      Alert.alert('No Child Selected', 'Please select a child first.');
      return;
    }
    console.log('Assignments pressed for child:', selectedChild.name);
    // TODO: Navigate to Assignments screen with child data
    // navigation.navigate('ChildAssignments', { childId: selectedChild.id });
  };

  const handleTimeTablePress = () => {
    if (!selectedChild) {
      Alert.alert('No Child Selected', 'Please select a child first.');
      return;
    }
    console.log('Time Table pressed for child:', selectedChild.name);
    // TODO: Navigate to TimeTable screen with child data
    // navigation.navigate('ChildTimeTable', { childId: selectedChild.id });
  };

  const handleFeeDetailsPress = () => {
    if (!selectedChild) {
      Alert.alert('No Child Selected', 'Please select a child first.');
      return;
    }
    console.log('Fee Details pressed for child:', selectedChild.name);
    // TODO: Navigate to Fee Details screen with child data
    // navigation.navigate('ChildFeeDetails', { childId: selectedChild.id });
  };

  const handleCommunicationPress = () => {
    console.log('Communication pressed');
    // TODO: Navigate to Teacher Communication screen
    // navigation.navigate('TeacherCommunication');
  };

  const handleReportsPress = () => {
    if (!selectedChild) {
      Alert.alert('No Child Selected', 'Please select a child first.');
      return;
    }
    console.log('Progress Reports pressed for child:', selectedChild.name);
    // TODO: Navigate to Progress Reports screen with child data
    // navigation.navigate('ProgressReports', { childId: selectedChild.id });
  };

  const handleNotificationsPress = () => {
    console.log('Notifications pressed');
    // TODO: Navigate to Notifications screen
    // navigation.navigate('Notifications');
  };

  const handleSettingsPress = () => {
    console.log('Settings pressed');
    // TODO: Navigate to Settings screen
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

  const handleChildSelection = (child) => {
    setSelectedChild(child);
    console.log('Selected child:', child.name);
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Parent Profile</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            {parentData.profileImage ? (
              <Image 
                source={{ uri: parentData.profileImage }} 
                style={styles.profileImage}
              />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <ProfileIcon width={90} height={90} fill="#FFFFFF" />
              </View>
            )}
          </View>
          <Text style={styles.userName}>{parentData.name}</Text>
          <Text style={styles.userRelationship}>{parentData.relationship}</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactText}>{parentData.email}</Text>
            <Text style={styles.contactText}>{parentData.phone}</Text>
          </View>
        </View>

        {/* Children Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Children</Text>
          
          {parentData.children && parentData.children.length > 0 ? (
            <>
              {parentData.children.map((child) => (
                <TouchableOpacity
                  key={child.id}
                  style={[
                    styles.childCard,
                    selectedChild?.id === child.id && styles.selectedChildCard,
                  ]}
                  onPress={() => handleChildSelection(child)}
                  activeOpacity={0.7}
                >
                  <View style={styles.childInfo}>
                    <Text style={[
                      styles.childName,
                      selectedChild?.id === child.id && styles.selectedChildName,
                    ]}>
                      {child.name}
                    </Text>
                    <Text style={styles.childDetails}>
                      Roll No: {child.rollNumber} | {child.class} - {child.section}
                    </Text>
                  </View>
                  {selectedChild?.id === child.id && (
                    <View style={styles.selectedIndicator}>
                      <Text style={styles.selectedIndicatorText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
              
              <TouchableOpacity
                style={styles.viewAllChildrenButton}
                onPress={handleChildrenPress}
                activeOpacity={0.7}
              >
                <ChildrenIcon width={20} height={20} />
                <Text style={styles.viewAllChildrenText}>View All Children</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.noChildrenContainer}>
              <Text style={styles.noChildrenText}>No children linked to this account</Text>
            </View>
          )}
        </View>

        {/* Academic Section */}
        {selectedChild && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Academic - {selectedChild.name}
            </Text>
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={handleAttendancePress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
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
                  <TimeTableIcon width={24} height={24} />
                </View>
                <Text style={styles.menuItemText}>Time Table</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuItem}
              onPress={handleReportsPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                  <ReportsIcon width={24} height={24} />
                </View>
                <Text style={styles.menuItemText}>Progress Reports</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Finance Section */}
        {selectedChild && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Finance</Text>
            
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={handleFeeDetailsPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                  <FeeIcon width={24} height={24} />
                </View>
                <Text style={styles.menuItemText}>Fee Details</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Communication Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Communication</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={handleCommunicationPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#E3F2FD' }]}>
                <CommunicationIcon width={24} height={24} />
              </View>
              <Text style={styles.menuItemText}>Message Teachers</Text>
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
    backgroundColor: '#EDE7F6',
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
  userRelationship: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    textAlign: 'center',
    marginBottom: 12,
  },
  contactInfo: {
    alignItems: 'center',
  },
  contactText: {
    fontSize: 13,
    color: '#999999',
    fontWeight: '400',
    marginTop: 2,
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
  childCard: {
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
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedChildCard: {
    borderColor: '#2842C4',
    backgroundColor: '#E3F2FD',
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  selectedChildName: {
    color: '#2842C4',
  },
  childDetails: {
    fontSize: 13,
    color: '#666666',
  },
  selectedIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2842C4',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  selectedIndicatorText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  viewAllChildrenButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2842C4',
    borderStyle: 'dashed',
  },
  viewAllChildrenText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2842C4',
    marginLeft: 8,
  },
  noChildrenContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 12,
  },
  noChildrenText: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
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

export default ParentProfile;