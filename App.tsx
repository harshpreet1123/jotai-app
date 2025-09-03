import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { RootState, store, useAppDispatch, useAppSelector } from './src/store';
import { checkLoginStatus } from './src/store/slices/authSlice';
import SplashScreen from './src/screens/SplashScreen';
import AppNavigator from './src/navigation/AppNavigator';
import FlashMessage from "react-native-flash-message";


// Component that handles authentication status checking
const AuthWrapper = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkLoginStatus());
  }, [dispatch]);

  return <AppNavigator />;
};

// Main App component
const MainApp = () => {
  const isLoading = useAppSelector((state: RootState) => state.auth.isLoading);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <AuthWrapper />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <Provider store={store}>
        <MainApp />
        <FlashMessage position="top" />
    </Provider>
  );
}