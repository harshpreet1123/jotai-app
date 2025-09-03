import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { RootState, useAppSelector } from "../store";
import AuthStackNavigator from "./AuthStackNavigator";
import MainStackNavigator from "./MainStackNavigator";
import { RootStackParamList } from "./types";
import { MainTabNavigator } from "./MainTabNavigator";

const RootStack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const token = useAppSelector((state: RootState) => state.auth.token);
  const isLoading = useAppSelector((state: RootState) => state.auth.isLoading);

  if (isLoading) {
    return null;
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {token == null ? (
        <RootStack.Screen name="Auth" component={AuthStackNavigator} />
      ) : (
        <>
          <RootStack.Screen name="Main" component={MainTabNavigator} />
          <RootStack.Screen name="Extra" component={MainStackNavigator} />
        </>
      )}
    </RootStack.Navigator>
  );
};

export default AppNavigator;
