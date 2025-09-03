import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import { MainStackParamList } from './types';
import NoteEditorScreen from '../screens/NoteEditorScreen';

const MainStack = createStackNavigator<MainStackParamList>();

const MainStackNavigator = () => {
  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }}>
      <MainStack.Screen name="Notes" component={NoteEditorScreen} />
    </MainStack.Navigator>
  );
};

export default MainStackNavigator;