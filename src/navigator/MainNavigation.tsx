import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/splashScreens/SplashScreen';
import LoginScreen from '../screens/authScreens/LoginScreen';
import DrawerNavigation from './DrawerNavigation';
import BasicDetailsScreen from '../screens/lenderScreens/FormScreens/BasicDetailsScreen';

const Stack = createNativeStackNavigator();

const MainNavigation = () => {
  return (
    <Stack.Navigator initialRouteName='HomeScreen' screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="BasicDetailsScreen" component={BasicDetailsScreen} />
      <Stack.Screen name="HomeScreen" component={DrawerNavigation} />

    </Stack.Navigator>
  );
};

export default MainNavigation;
