import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import HomeScreen from './screens/HomeScreen';
import DocumentScreen from './screens/DocumentScreen';
import SupportScreen from './screens/SupportScreen';
import SafetyScreen from './screens/SafetyScreen';
import MoreScreen from './screens/MoreScreen';
import { TabBarIcon } from './components/TabBarIcon';

SplashScreen.preventAutoHideAsync();

const Tab = createBottomTabNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    'Geist': require('../assets/fonts/Geist-Regular.ttf'),
    'Geist-Bold': require('../assets/fonts/Geist-Bold.ttf'),
  });

  React.useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: '#2E5266',
            tabBarInactiveTintColor: '#9CA3AF',
            tabBarStyle: {
              backgroundColor: '#FEFAF9',
              borderTopColor: '#E5E7EB',
              borderTopWidth: 1,
              paddingBottom: 5,
              height: 70,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontFamily: 'Geist',
              marginTop: 4,
            },
          })}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
            }}
          />
          <Tab.Screen
            name="Document"
            component={DocumentScreen}
            options={{
              tabBarIcon: ({ color }) => <TabBarIcon name="document-text" color={color} />,
            }}
          />
          <Tab.Screen
            name="Support"
            component={SupportScreen}
            options={{
              tabBarIcon: ({ color }) => <TabBarIcon name="chatbubble" color={color} />,
            }}
          />
          <Tab.Screen
            name="Safety"
            component={SafetyScreen}
            options={{
              tabBarIcon: ({ color }) => <TabBarIcon name="shield" color={color} />,
            }}
          />
          <Tab.Screen
            name="More"
            component={MoreScreen}
            options={{
              tabBarIcon: ({ color }) => <TabBarIcon name="ellipsis-horizontal" color={color} />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
