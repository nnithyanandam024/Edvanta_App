import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, Keyboard, Platform } from 'react-native';

// ==================== Import Parent Screens ====================
import HomeScreen from '../screens/Parent/Home/ParentHome';
import ExploreScreen from '../screens/Parent/Explore/ParentExplore';
import LeaveApplyScreen from '../screens/Parent/LeaveApply/LeaveApply';
import SurveyScreen from '../screens/Parent/Survey/SurveyHome';
import ProfileScreen from '../screens/Parent/Profile/ParentProfile';

// ==================== Import SVG Icons ====================
// TODO: Import your SVG icons here
// Default (inactive) icons
import HomeIcon from '../assets/Parent/home.svg';
import ExploreIcon from '../assets/Parent/explore.svg';
import LeaveApplyIcon from '../assets/Parent/leave-apply.svg';
import SurveyIcon from '../assets/Parent/survey.svg';
import ProfileIcon from '../assets/Parent/profile.svg';

// Active (clicked) icons
import HomeActiveIcon from '../assets/Parent/home-active.svg';
import ExploreActiveIcon from '../assets/Parent/explore-active.svg';
import LeaveApplyActiveIcon from '../assets/Parent/leave-apply-active.svg';
import SurveyActiveIcon from '../assets/Parent/survey-active.svg';
import ProfileActiveIcon from '../assets/Parent/profile-active.svg';

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();

// ==================== Home Stack Navigator ====================
// Stack for Home tab to allow nested navigation
const HomeStackNavigator = () => {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="ParentHome"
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
        name="ChildDetails" 
        component={ChildDetails} 
        options={{ headerShown: false }}
      /> */}
    </HomeStack.Navigator>
  );
};

// ==================== Parent Tab Navigator ====================
const ParentTabNavigator = () => {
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
            const Icon = focused ? HomeActiveIcon : HomeIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />

      {/* Explore Tab */}
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          tabBarLabel: 'Explore',
          tabBarIcon: ({ focused }) => {
            const Icon = focused ? ExploreActiveIcon : ExploreIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />

      {/* Leave Apply Tab */}
      <Tab.Screen
        name="LeaveApply"
        component={LeaveApplyScreen}
        options={{
          tabBarLabel: 'Leave Apply',
          tabBarIcon: ({ focused }) => {
            const Icon = focused ? LeaveApplyActiveIcon : LeaveApplyIcon;
            return <Icon width={24} height={24} />;
          },
        }}
      />

      {/* Survey Tab */}
      <Tab.Screen
        name="Survey"
        component={SurveyScreen}
        options={{
          tabBarLabel: 'Survey',
          tabBarIcon: ({ focused }) => {
            const Icon = focused ? SurveyActiveIcon : SurveyIcon;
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
});

export default ParentTabNavigator;