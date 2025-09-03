// components/AddBottomSheet.tsx
import React, { forwardRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import { Ionicons } from "@expo/vector-icons";

export interface AddOption {
  icon: string;
  label: string;
  color: string;
  onPress?: () => void;
}

interface AddBottomSheetProps {
  onOptionSelect?: (option: AddOption) => void;
}

const AddBottomSheet = forwardRef<RBSheet, AddBottomSheetProps>(
  ({ onOptionSelect }, ref) => {
    const [selectedCategory, setSelectedCategory] = useState<
      "note" | "knowledge" | null
    >(null);

    const noteTemplates: AddOption[] = [
      { icon: "document-text-outline", label: "Blank Note", color: "#6366F1" },
      { icon: "school-outline", label: "Class Notes", color: "#8B5CF6" },
      { icon: "people-outline", label: "Meeting Notes", color: "#3B82F6" },
      { icon: "medical-outline", label: "Medical Interview", color: "#10B981" },
      { icon: "list-outline", label: "To-Do List", color: "#F59E0B" },
      { icon: "bulb-outline", label: "Ideas", color: "#EC4899" },
    ];

    const knowledgeOptions: AddOption[] = [
      { icon: "mic-outline", label: "Recording", color: "#10B981" },
      { icon: "document-outline", label: "PDF", color: "#EF4444" },
      { icon: "document-outline", label: "Word", color: "#3B82F6" },
      { icon: "image-outline", label: "Image", color: "#F59E0B" },
      { icon: "link-outline", label: "Web Link", color: "#6366F1" },
      { icon: "logo-youtube", label: "YouTube Video", color: "#EF4444" },
      { icon: "text-outline", label: "Text Snippet", color: "#8B5CF6" },
      { icon: "book-outline", label: "Book Reference", color: "#10B981" },
      { icon: "grid-outline", label: "Spreadsheet", color: "#22C55E" },
    ];

    const handleCategorySelect = (category: "note" | "knowledge") => {
      try {
        setSelectedCategory(category);
        console.log(category);
      } catch (error) {
        console.log(error);
      }
    };

    const handleOptionPress = (option: AddOption) => {
      if (onOptionSelect) {
        onOptionSelect(option);
      }
      // Close the bottom sheet
      (ref as React.MutableRefObject<RBSheet>).current?.close();
    };

    const handleBack = () => {
      setSelectedCategory(null);
    };

    return (
      <RBSheet
        ref={ref}
        height={
            Dimensions.get("screen").height * 0.50
        }
        closeOnPressMask={true}
        onClose={() => handleBack()}
        customStyles={{
          container: styles.sheetContainer,
          draggableIcon: styles.draggableIcon,
        }}
      >
        <View style={styles.sheetContent}>
          {selectedCategory ? (
            <>
              <View style={styles.header}>
                <TouchableOpacity
                  onPress={handleBack}
                  style={styles.backButton}
                >
                  <Ionicons name="arrow-back" size={24} color="#6366F1" />
                </TouchableOpacity>
                <Text style={styles.sheetTitle}>
                  {selectedCategory === "note"
                    ? "Note Templates"
                    : "Add Knowledge"}
                </Text>
                <View style={styles.backButtonPlaceholder} />
              </View>
              <ScrollView style={styles.optionsScrollView}>
                <View style={styles.optionsContainer}>
                  {(selectedCategory === "note"
                    ? noteTemplates
                    : knowledgeOptions
                  ).map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionButton}
                      onPress={() => handleOptionPress(option)}
                    >
                      <View
                        style={[
                          styles.optionIcon,
                          { backgroundColor: option.color },
                        ]}
                      >
                        <Ionicons
                          name={option.icon as any}
                          size={24}
                          color="#fff"
                        />
                      </View>
                      <Text style={styles.optionLabel}>{option.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </>
          ) : (
            <>
              <Text style={styles.sheetTitle}>What would you like to add?</Text>
              <View style={styles.categoryContainer}>
                <TouchableOpacity
                  style={styles.categoryButton}
                  onPress={() => handleCategorySelect("note")}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: "#6366F1" },
                    ]}
                  >
                    <Ionicons
                      name="document-text-outline"
                      size={32}
                      color="#fff"
                    />
                  </View>
                  <Text style={styles.categoryLabel}>Note</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.categoryButton}
                  onPress={() => handleCategorySelect("knowledge")}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      { backgroundColor: "#10B981" },
                    ]}
                  >
                    <Ionicons name="library-outline" size={32} color="#fff" />
                  </View>
                  <Text style={styles.categoryLabel}>Knowledge</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </RBSheet>
    );
  }
);

const styles = StyleSheet.create({
  sheetContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  draggableIcon: {
    backgroundColor: "#D1D5DB",
    width: 40,
  },
  sheetContent: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    padding: 4,
  },
  backButtonPlaceholder: {
    width: 32,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1F2937",
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  categoryButton: {
    alignItems: "center",
    width: "40%",
  },
  categoryIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4B5563",
  },
  optionsScrollView: {
    flex: 1,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  optionButton: {
    width: "30%",
    alignItems: "center",
    marginBottom: 20,
  },
  optionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  optionLabel: {
    fontSize: 14,
    color: "#4B5563",
    textAlign: "center",
  },
});

export default AddBottomSheet;
