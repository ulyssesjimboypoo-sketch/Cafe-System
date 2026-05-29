import React from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import AppNavigator from './src/navigation/AppNavigator';

import {
  UserProvider,
} from './src/context/UserContext';

import {
  CartProvider,
} from './src/context/CartContext';

import {
  ThemeProvider,
} from './src/context/ThemeContext';

import {
  useFonts,
} from 'expo-font';

import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';

export default function App() {

  const [fontsLoaded] =
    useFonts({
      Poppins_400Regular,
      Poppins_500Medium,
      Poppins_600SemiBold,
      Poppins_700Bold,
    });

  if (!fontsLoaded) {
    return null;
  }

  return (

    <ThemeProvider>

      <UserProvider>

        <CartProvider>

          <NavigationContainer>

            <AppNavigator />

          </NavigationContainer>

        </CartProvider>

      </UserProvider>

    </ThemeProvider>

  );

}