import React from "react";
import { TouchableOpacity, View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useGetKnowledgeItemsQuery } from "../../services/api/knowledgeApi";
import { KnowledgeItem } from "../../types/types";

interface KnowledgeProps {}

const Knowledge: React.FC<KnowledgeProps> = ({ }) => {
  const { data, isLoading, error } = useGetKnowledgeItemsQuery();
  
  // Handle loading state
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6366F1" />
        <Text style={styles.loadingText}>Loading knowledge items...</Text>
      </View>
    );
  }
  
  // Handle error state
  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle" size={48} color="#EF4444" />
        <Text style={styles.errorText}>Failed to load knowledge items</Text>
        <Text style={styles.errorSubText}>Please try again later</Text>
      </View>
    );
  }
  
  // Handle empty state
  if (!data?.data || data.data.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="folder-open" size={48} color="#9CA3AF" />
        <Text style={styles.emptyText}>No knowledge items found</Text>
        <Text style={styles.emptySubText}>Add your first item to get started</Text>
      </View>
    );
  }
  
  const knowledgeItems: KnowledgeItem[] = data.data;

  return (
    <>
      {knowledgeItems.map((item) => (
        <TouchableOpacity key={item._id} style={styles.knowledgeCard}>
          <View style={styles.knowledgeIcon}>
            <Ionicons
              name={
                item.type === "pdf" || item.mimeType.includes("pdf")
                  ? "document"
                  : item.type === "audio" || item.mimeType.includes("audio")
                  ? "mic"
                  : item.type === "image" || item.mimeType.includes("image")
                  ? "image"
                  : "document-text"
              }
              size={24}
              color="#6366F1"
            />
          </View>
          <View style={styles.knowledgeContent}>
            <Text style={styles.knowledgeTitle} numberOfLines={1}>
              {item.originalName}
            </Text>
            <Text style={styles.knowledgeType}>
              {item.type.toUpperCase()} • {formatFileSize(item.size)}
            </Text>
            {item.description ? (
              <Text style={styles.knowledgeDescription} numberOfLines={2}>
                {item.description}
              </Text>
            ) : null}
          </View>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </>
  );
};

// Helper function to format file size
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

const styles = StyleSheet.create({
  knowledgeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  knowledgeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  knowledgeContent: {
    flex: 1,
  },
  knowledgeTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1F2937",
    marginBottom: 4,
  },
  knowledgeType: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 4,
  },
  knowledgeDescription: {
    fontSize: 12,
    color: "#6B7280",
    fontStyle: "italic",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    color: "#6B7280",
  },
  errorText: {
    marginTop: 12,
    color: "#EF4444",
    fontWeight: "500",
  },
  errorSubText: {
    marginTop: 4,
    color: "#9CA3AF",
    fontSize: 12,
  },
  emptyText: {
    marginTop: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  emptySubText: {
    marginTop: 4,
    color: "#9CA3AF",
    fontSize: 12,
  },
});

export default Knowledge;