import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, Keyboard, Platform, View } from 'react-native';

// ==================== Import Admin Screens ====================
import HomeScreen from '../screens/Admin/Home/AdminHome';
import CurriculumScreen from '../screens/Admin/Curriculum/CurriculumHome';
import ReportsScreen from '../screens/Admin/Reports/AdminReports';
import ProfileScreen from '../screens/Admin/Profile/AdminProfile';
import ScanScreen from '../screens/Scan/AttendenceMark.jsx'; 

// ==================== Import SVG Icons ====================
// TODO: Import your SVG icons here
// Default (inactive) icons
import HomeIcon from '../assets/Admin/home.svg';
import CurriculumIcon from '../assets/Admin/curriculum.svg';
import ScanIcon from '../assets/Admin/scan.svg';
import ReportsIcon from '../assets/Admin/reports.svg';
import ProfileIcon from '../assets/Admin/profile.svg';

// Active (clicked) icons
import HomeActiveIcon from '../assets/Admin/home-active.svg';
import CurriculumActiveIcon from '../assets/Admin/curriculum-active.svg';
import ScanActiveIcon from '../assets/Admin/scan.svg';
import ReportsActiveIcon from '../assets/Admin/reports-active.svg';
import ProfileActiveIcon from '../assets/Admin/profile-active.svg';

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();

// ==================== Home Stack Navigator ====================
// Stack for Home tab to allow nested navigation
const HomeStackNavigator = () => {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="AdminHome"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      {/* Add additional screens that should be accessible from Home
      <HomeStack.Screen 
        name="Notifications" 
        component={Notifications} 
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="UserManagement" 
        component={UserManagement} 
        options={{ headerShown: false }}
      /> */}
    </HomeStack.Navigator>
  );
};

// ==================== Custom Scan Button Component ====================
// This creates the centered elevated scan button
const ScanButton = ({ focused }) => {
  return (
    <View style={styles.scanButtonContainer}>
      <View style={[styles.scanButton, focused && styles.scanButtonActive]}>
        {/* TODO: Replace with your ScanIcon and ScanActiveIcon */}
        {focused ? (
          <ScanActiveIcon width={32} height={32} />
        ) : (
          <ScanIcon width={32} height={32} />
        )}
      </View>
    </View>
  );
};

// ==================== Admin Tab Navigator ====================
const AdminTabNavigator = () => {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // Handle keyboard visibility to hide tab bar when keyboard is open
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          ...styles.tabBar,
          display: keyboardVisible ? 'none' : 'flex',
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#4F46E5', // Blue color for active state
        tabBarInactiveTintColor: '#9CA3AF', // Gray color for inactive state
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      {/* Home Tab */}
      <Tab.Screen
        name="HomeStack"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => {
            // TODO: Replace with your HomeIcon and HomeActiveIcon
            const Icon = focused ? HomeActiveIcon : HomeIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />

      {/* Curriculum Tab */}
      <Tab.Screen
        name="Curriculum"
        component={CurriculumScreen}
        options={{
          tabBarLabel: 'Curriculum',
          tabBarIcon: ({ focused }) => {
            // TODO: Replace with your CurriculumIcon and CurriculumActiveIcon
            const Icon = focused ? CurriculumActiveIcon : CurriculumIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />

      {/* Scan Tab - Center elevated button */}
      <Tab.Screen
        name="Scan"
        component={ScanScreen}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => <ScanButton focused={focused} />,
        }}
      />

      {/* Reports Tab */}
      <Tab.Screen
        name="Reports"
        component={ReportsScreen}
        options={{
          tabBarLabel: 'Reports',
          tabBarIcon: ({ focused }) => {
            // TODO: Replace with your ReportsIcon and ReportsActiveIcon
            const Icon = focused ? ReportsActiveIcon : ReportsIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />

      {/* Profile Tab */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => {
            // TODO: Replace with your ProfileIcon and ProfileActiveIcon
            const Icon = focused ? ProfileActiveIcon : ProfileIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />
    </Tab.Navigator>
  );
};

// ==================== Styles ====================
const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingBottom: 8,
    paddingTop: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
  // Styles for the center scan button
  scanButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20, // Elevate the button above the tab bar
  },
  scanButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4F46E5', // Blue background
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#4F46E5',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  scanButtonActive: {
    backgroundColor: '#4338CA', // Darker blue when active
  },
});

export default AdminTabNavigator;