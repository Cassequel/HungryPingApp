import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList, FriendsStackParamList } from './types';
import { FeedScreen } from '../screens/feed/FeedScreen';
import { SendPingScreen } from '../screens/ping/SendPingScreen';
import { FriendsScreen } from '../screens/friends/FriendsScreen';
import { AddFriendScreen } from '../screens/friends/AddFriendScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { colors } from '../theme/colors';
import { useFriendStore } from '../store/friendStore';

const Tab = createBottomTabNavigator<MainTabParamList>();
const FriendsStack = createNativeStackNavigator<FriendsStackParamList>();

function FriendsNavigator() {
  return (
    <FriendsStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
      }}
    >
      <FriendsStack.Screen
        name="FriendsList"
        component={FriendsScreen}
        options={{ headerShown: false }}
      />
      <FriendsStack.Screen
        name="AddFriend"
        component={AddFriendScreen}
        options={{ title: 'Add Friend', headerBackTitle: '' }}
      />
    </FriendsStack.Navigator>
  );
}

export function MainTabNavigator() {
  const pendingCount = useFriendStore((s) => s.pendingRequests.length);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textDim,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.5,
          textTransform: 'uppercase',
        },
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
            Feed: ['home', 'home-outline'],
            Ping: ['notifications', 'notifications-outline'],
            Friends: ['people', 'people-outline'],
            Profile: ['person', 'person-outline'],
          };
          const [active, inactive] = icons[route.name] ?? ['ellipse', 'ellipse-outline'];
          return <Ionicons name={focused ? active : inactive} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Ping" component={SendPingScreen} />
      <Tab.Screen
        name="Friends"
        component={FriendsNavigator}
        options={{ tabBarBadge: pendingCount > 0 ? pendingCount : undefined }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
