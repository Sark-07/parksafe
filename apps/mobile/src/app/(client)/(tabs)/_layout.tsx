import { Tabs } from 'expo-router';
import { Map, Calendar, Bell, User } from 'lucide-react-native';
import { useThemeColors } from '@/hooks';
import { useNotificationStore } from '@/stores';
import { CountBadge } from '@/components/ui';
import { FontFamily, Layout } from '@/constants';
import { View } from 'react-native';

export default function ClientTabLayout() {
  const theme = useThemeColors();
  const unreadCount = useNotificationStore((s) => s.unreadCount);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.tabBarBg,
          borderTopColor: theme.tabBarBorder,
          height: Layout.tabBarHeight,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarActiveTintColor: theme.tabIconSelected,
        tabBarInactiveTintColor: theme.tabIconDefault,
        tabBarLabelStyle: {
          fontFamily: FontFamily.medium,
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Discover',
          tabBarIcon: ({ color }) => (
            <Map size={22} color={color} strokeWidth={1.8} />
          ),
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarIcon: ({ color }) => (
            <Calendar size={22} color={color} strokeWidth={1.8} />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color }) => (
            <View>
              <Bell size={22} color={color} strokeWidth={1.8} />
              <CountBadge
                count={unreadCount}
                style={{ position: 'absolute', top: -4, right: -8 }}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <User size={22} color={color} strokeWidth={1.8} />
          ),
        }}
      />
    </Tabs>
  );
}
