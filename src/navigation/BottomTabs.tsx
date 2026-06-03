import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MainTabParamList } from '../types/navigation';
import { DashboardScreen } from '../screens/DashboardScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { EarningsScreen } from '../screens/EarningsScreen';
import { AlertsScreen } from '../screens/AlertsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors, radius, typography } from '../theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const BottomTabs = () => {
  const insets = useSafeAreaInsets();
  
  // Calculate bottom spacing safely. If insets exist (like iPhone notch), use them plus a small gap.
  // Otherwise default to a nice 20px gap.
  const bottomSpacing = Math.max(insets.bottom + 10, 20);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text.secondary,
        tabBarStyle: {
          position: 'absolute',
          bottom: bottomSpacing,
          left: 20,
          right: 20,
          height: 76, // Increased height for more spacious layout
          backgroundColor: 'rgba(28, 30, 38, 0.92)',
          borderRadius: 38, // Adjusted pill radius for taller height
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: 'rgba(255, 255, 255, 0.05)',
          elevation: 15,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.4,
          shadowRadius: 15,
          paddingTop: 10,
          paddingBottom: 10,
          paddingHorizontal: 10,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'help-circle';

          if (route.name === 'DashboardTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'OrdersTab') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'EarningsTab') {
            iconName = focused ? 'wallet' : 'wallet-outline';
          } else if (route.name === 'AlertsTab') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'ProfileTab') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
              <Ionicons 
                name={iconName} 
                size={focused ? size + 2 : size} 
                color={color} 
                style={focused ? styles.glowIcon : null} 
              />
            </View>
          );
        },
        tabBarLabel: ({ focused, color, children }) => (
          <Text style={[styles.tabLabel, { color }, focused && styles.activeTabLabel]}>
            {children}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="DashboardTab" component={DashboardScreen} options={{ tabBarLabel: 'Dashboard' }} />
      <Tab.Screen name="OrdersTab" component={OrdersScreen} options={{ tabBarLabel: 'Orders' }} />
      <Tab.Screen name="EarningsTab" component={EarningsScreen} options={{ tabBarLabel: 'Earnings' }} />
      <Tab.Screen name="AlertsTab" component={AlertsScreen} options={{ tabBarLabel: 'Alerts' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    width: 48,
    borderRadius: 18,
    marginBottom: 4,
  },
  activeIconContainer: {
    backgroundColor: 'rgba(46, 235, 127, 0.1)',
  },
  glowIcon: {
    textShadowColor: 'rgba(46, 235, 127, 0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  tabLabel: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 10,
  },
  activeTabLabel: {
    fontFamily: typography.fontFamily.bold,
    textShadowColor: 'rgba(46, 235, 127, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
});
