import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

function HomeIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z" fill={color} />
    </Svg>
  );
}

function AppsIcon({ color, focused }: { color: string; focused: boolean }) {
  const fill = focused ? '#0A7EA4' : color;
  return (
    <Svg width={25} height={25} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="11" fill={fill} />
      <Path d="M17,7h-5l-1-1H6C5.4,6,5,6.4,5,7v8c0,0.6,0.4,1,1,1h12c0.6,0,1-0.4,1-1V8C19,7.4,18.6,7,17,7z" fill="white" />
      <Rect x="11" y="10" width="6" height="3" rx="0.5" fill="white" stroke="#666666" strokeWidth="0.8" />
    </Svg>
  );
}

function GoldIcon({ color, focused }: { color: string; focused: boolean }) {
  const fill = focused ? '#0A7EA4' : color;
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="11" fill={fill} />
      <Circle cx="12" cy="12" r="8" fill="white" />
      <Circle cx="12" cy="12" r="7" fill="#999999" />
      <Rect x="10.5" y="7" width="3" height="10" rx="1.5" fill="white" />
    </Svg>
  );
}

function GameIcon({ color }: { color: string }) {
  return <Ionicons name="game-controller" size={24} color={color} />;
}

function ProfileIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill={color} />
    </Svg>
  );
}

export default function TabLayout() {
  const colorScheme = 'light'; // Always use light theme

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 80,
          paddingTop: 5,
          paddingBottom: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'All Apps',
          tabBarIcon: ({ color, focused }) => <AppsIcon color={color} focused={!!focused} />,
        }}
      />
      <Tabs.Screen
        name="gold"
        options={{
          title: 'Gold',
          tabBarIcon: ({ color, focused }) => <GoldIcon color={color} focused={!!focused} />,
        }}
      />
      <Tabs.Screen
        name="game"
        options={{
          title: 'Game',
          tabBarIcon: ({ color }) => <GameIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <ProfileIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
