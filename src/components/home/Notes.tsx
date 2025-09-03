import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export interface NoteItem {
  id: number;
  title: string;
  date: string;
  type: "student" | "meeting" | "medical" | "general";
}

interface NotesProps {
  notes: NoteItem[];
}

const Notes: React.FC<NotesProps> = ({ notes }) => {
  const navigation = useNavigation();

  return (
    <>
      {notes.map((note) => (
        <TouchableOpacity
          key={note.id}
          style={styles.card}
          onPress={() => {
            navigation.navigate("Extra", {
              screen: "Notes",
            });
          }}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.typeIndicator, styles[note.type]]} />
            <Text style={styles.cardTitle}>{note.title}</Text>
          </View>
          <Text style={styles.cardDate}>{note.date}</Text>
          <View style={styles.cardFooter}>
            <View style={styles.aiOptions}>
              <TouchableOpacity style={styles.aiOption}>
                <Ionicons name="document-text" size={16} color="#6366F1" />
                <Text style={styles.aiOptionText}>Summary</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.aiOption}>
                <Ionicons name="albums" size={16} color="#10B981" />
                <Text style={styles.aiOptionText}>Flashcards</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.aiOption}>
                <Ionicons name="help-circle" size={16} color="#F59E0B" />
                <Text style={styles.aiOptionText}>Quiz</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  typeIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: 8,
  },
  student: {
    backgroundColor: "#6366F1",
  },
  meeting: {
    backgroundColor: "#10B981",
  },
  medical: {
    backgroundColor: "#EF4444",
  },
  general: {
    backgroundColor: "#F59E0B",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  cardDate: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 12,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 12,
  },
  aiOptions: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  aiOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  aiOptionText: {
    fontSize: 12,
    color: "#4B5563",
    marginLeft: 4,
  },
});

export default Notes;