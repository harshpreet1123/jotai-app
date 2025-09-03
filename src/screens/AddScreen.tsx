// screens/AddScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainStackParamList } from '../navigation/types';

type AddScreenRouteProp = StackNavigationProp<MainStackParamList, "Add">;

type Props = {
  navigation: AddScreenRouteProp;
};

const AddScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Add Screen - This is just a placeholder</Text>
      <Text style={styles.subText}>The actual functionality is in the bottom sheet</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  text: {
    fontSize: 18,
    color: '#4B5563',
    marginBottom: 10,
  },
  subText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default AddScreen;