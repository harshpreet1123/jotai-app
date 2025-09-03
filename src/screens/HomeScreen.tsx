// screens/HomeScreen.tsx
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import { MainStackParamList } from "../navigation/types";
import AddBottomSheet, { AddOption } from "../components/AddBottomSheet";
import { useNavigation } from "@react-navigation/native";
import Notes, { NoteItem } from "../components/home/Notes";
import Knowledge, { KnowledgeItem } from "../components/home/Knowledge";

type HomeScreenRouteProp = StackNavigationProp<MainStackParamList, "Home">;

type Props = {
  navigation: HomeScreenRouteProp;
};

const HomeScreen: React.FC<Props> = ({}) => {
  const [activeTab, setActiveTab] = useState<"notes" | "knowledge">("notes");
  const bottomSheetRef = useRef<any>(null);
  const navigation = useNavigation();

  // Sample data
  const notes: NoteItem[] = [
    {
      id: 1,
      title: "Biology Class Notes",
      date: "2 hours ago",
      type: "student",
    },
    { id: 2, title: "Team Meeting", date: "1 day ago", type: "meeting" },
    {
      id: 3,
      title: "Patient Consultation",
      date: "2 days ago",
      type: "medical",
    },
    { id: 4, title: "Personal Journal", date: "3 days ago", type: "general" },
  ];


  const handleAddOptionSelect = (option: AddOption) => {
    console.log("Selected option:", option);
    // Handle different add options here
    // You can navigate to different screens based on the option
  };

  const openBottomSheet = () => {
    bottomSheetRef.current?.open();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Knowledge AI</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color="#4B5563" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "notes" && styles.activeTab]}
          onPress={() => setActiveTab("notes")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "notes" && styles.activeTabText,
            ]}
          >
            Notes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "knowledge" && styles.activeTab]}
          onPress={() => setActiveTab("knowledge")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "knowledge" && styles.activeTabText,
            ]}
          >
            Knowledge Hub
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === "notes" ? (
          <Notes notes={notes} />
        ) : (
          <Knowledge />
        )}
      </ScrollView>

      {/* <AddBottomSheet 
        ref={bottomSheetRef} 
        onOptionSelect={handleAddOptionSelect}
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: "#6366F1",
  },
  tabText: {
    color: "#9CA3AF",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
});

export default HomeScreen;