import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Search, Globe, Settings } from 'lucide-react-native';

const NEON_GREEN = '#39FF14';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // This removes "Tab One" from the top
        tabBarStyle: { 
          backgroundColor: '#000', 
          borderTopWidth: 0, 
          height: 65, 
          paddingBottom: 12 
        },
        tabBarActiveTintColor: NEON_GREEN,
        tabBarInactiveTintColor: '#444',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Search color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="countries"
        options={{
          title: 'Countries',
          tabBarIcon: ({ color }) => <Globe color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => <Settings color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}