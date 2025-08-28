import { Tabs } from 'expo-router';
import { useTheme } from '../contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.text + '80',
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 60 + insets.bottom, // Account for bottom safe area
          paddingBottom: insets.bottom, // Padding for safe area
          paddingTop: 8,
        },
        tabBarItemStyle: {
          height: 60,
          justifyContent: 'center',
          alignItems: 'center',
        },
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTitleStyle: {
          color: colors.text,
        },
        headerTintColor: colors.text,
        tabBarHideOnKeyboard: true,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={{
                backgroundColor: focused ? '#FF5524' : 'transparent',
                borderRadius: 50,
                padding: 6,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons
                name="home"
                size={size - 2}
                color={focused ? '#fff' : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={{
                backgroundColor: focused ? '#FF5524' : 'transparent',
                borderRadius: 50,
                padding: 6,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons
                name="search"
                size={size - 2}
                color={focused ? '#fff' : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={{
                backgroundColor: focused ? '#FF5524' : 'transparent',
                borderRadius: 50,
                padding: 6,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons
                name="notifications"
                size={size - 2}
                color={focused ? '#fff' : color}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color, size }) => (
            <View
              style={{
                backgroundColor: focused ? '#FF5524' : 'transparent',
                borderRadius: 50,
                padding: 6,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Ionicons
                name="person"
                size={size - 2}
                color={focused ? '#fff' : color}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}