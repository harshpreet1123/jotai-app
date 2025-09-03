// In your navigation setup file
import React, { useRef } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import AddScreen from "../screens/AddScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CustomBottomTab from "../components/CustomBottomTab";
import AddBottomSheet from "../components/AddBottomSheet";
import NoteEditorScreen from "../screens/NoteEditorScreen";

const Tab = createBottomTabNavigator();

export const MainTabNavigator = () => {
  const bottomSheetRef = useRef<any>(null);

  const openBottomSheet = () => {
    bottomSheetRef.current?.open();
  };

  return (
    <>
      <Tab.Navigator
        tabBar={(props) => (
          <CustomBottomTab {...props} openAddSheet={openBottomSheet} />
        )}
        screenOptions={{ headerShown: false }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Add" component={AddScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
      <AddBottomSheet ref={bottomSheetRef} />
    </>
  );
};
