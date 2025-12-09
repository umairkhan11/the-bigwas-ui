import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Home from '../Home';
import Profile from '../Profile';
import EditProfile from '../EditProfile'

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#049EBC',
          height: 75,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 30,
          position: 'absolute',
bottom: 20,
        },
        tabBarActiveTintColor: '#FF5533',
        tabBarInactiveTintColor: 'white',
        tabBarLabelStyle: { fontSize: 12, marginBottom: 5 },
        tabBarIconStyle: { marginTop: 10 }, 
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={24} color={color} />; 
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Profile" component={Profile} />

    </Tab.Navigator>
  );
}
