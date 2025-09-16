
import { Provider as ReduxProvider, useDispatch, useSelector } from 'react-redux';

import './global.css'
import SplashScreen from './src/screens/splashScreens/SplashScreen';
import LoginScreen from './src/screens/authScreens/LoginScreen';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { store } from './src/store/store';
import MainNavigation from './src/navigator/MainNavigation';

function App() {

  return (
    <ReduxProvider store={store}>
      <NavigationContainer>
        <MainNavigation />
      </NavigationContainer>
    </ReduxProvider>
  );
}

export default App;
