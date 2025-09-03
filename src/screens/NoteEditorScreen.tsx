// screens/NoteEditorScreen.tsx
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Define our note template types
type NoteTemplate =
  | "blank"
  | "class"
  | "meeting"
  | "medical"
  | "todo"
  | "ideas";

interface Tab {
  id: string;
  title: string;
  icon: string;
}

interface ToolbarButton {
  id: string;
  icon: string;
  action: string;
  label?: string;
}

const NoteEditorScreen = ({ navigation }) => {
  const template = "class";
  const [activeTab, setActiveTab] = useState("summary");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState<Record<string, string>>({
    summary: "",
    details: "",
    actions: "",
  });
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const textInputRef = useRef<TextInput>(null);

  // Define tabs based on template type
  const getTabs = (): Tab[] => {
    switch (template as NoteTemplate) {
      case "class":
        return [
          { id: "summary", title: "Summary", icon: "document-text" },
          { id: "details", title: "Details", icon: "list" },
          { id: "keypoints", title: "Key Points", icon: "bookmark" },
          { id: "homework", title: "Homework", icon: "school" },
        ];
      case "meeting":
        return [
          { id: "summary", title: "Summary", icon: "document-text" },
          { id: "attendees", title: "Attendees", icon: "people" },
          { id: "actions", title: "Actions", icon: "checkmark-done" },
        ];
      case "medical":
        return [
          { id: "summary", title: "Visit", icon: "medical" },
          { id: "symptoms", title: "Symptoms", icon: "pulse" },
          { id: "treatment", title: "Treatment", icon: "medkit" },
        ];
      case "todo":
        return [
          { id: "summary", title: "Tasks", icon: "checklist" },
          { id: "priority", title: "Priority", icon: "flag" },
        ];
      case "ideas":
        return [
          { id: "summary", title: "Concept", icon: "bulb" },
          { id: "details", title: "Details", icon: "expand" },
        ];
      default:
        return [
          { id: "summary", title: "Notes", icon: "document-text" },
        ];
    }
  };

  const tabs = getTabs();

  // Markdown toolbar buttons
  const toolbarButtons: ToolbarButton[] = [
    { id: "bold", icon: "text", action: "**", label: "B" },
    { id: "italic", icon: "text-outline", action: "*", label: "I" },
    { id: "heading", icon: "text", action: "# ", label: "H1" },
    { id: "subheading", icon: "text", action: "## ", label: "H2" },
    { id: "bullet", icon: "list", action: "- " },
    { id: "number", icon: "list-outline", action: "1. " },
    { id: "checkbox", icon: "checkbox-outline", action: "- [ ] " },
    { id: "link", icon: "link", action: "[]()" },
    { id: "code", icon: "code-slash", action: "`" },
  ];

  // Get template title
  const getTemplateTitle = (): string => {
    switch (template as NoteTemplate) {
      case "class": return "Class Notes";
      case "meeting": return "Meeting Notes";
      case "medical": return "Medical Notes";
      case "todo": return "To-Do List";
      case "ideas": return "Ideas";
      default: return "Notes";
    }
  };

  // Default content for each tab based on template
  const getDefaultContent = (tabId: string): string => {
    switch (template as NoteTemplate) {
      case "class":
        if (tabId === "summary") return "Class Summary\n\nDate: \nSubject: \nProfessor: \n\nOverview\n";
        if (tabId === "keypoints") return "Key Points\n\n• \n• \n• ";
        if (tabId === "homework") return "Homework & Assignments\n\n☐ \n☐ ";
        return tabs.find(t => t.id === tabId)?.title + "\n\n";
      case "meeting":
        if (tabId === "summary") return "Meeting Notes\n\nDate: \nTime: \nLocation: \n\nAgenda\n";
        if (tabId === "attendees") return "Attendees\n\n• \n• \n• ";
        if (tabId === "actions") return "Action Items\n\n☐ \n☐ ";
        return tabs.find(t => t.id === tabId)?.title + "\n\n";
      default:
        return (tabs.find(t => t.id === tabId)?.title || "Notes") + "\n\n";
    }
  };

  // Initialize content if empty
  const content = noteContent[activeTab] || getDefaultContent(activeTab);

  const handleSave = () => {
    console.log("Saving note:", { title: noteTitle, content: noteContent });
    navigation.pop();
  };

  // Convert markdown to display format for WYSIWYG
  const convertToDisplayFormat = (text: string): string => {
    let displayText = text;
    
    // Convert markdown to visual equivalents
    displayText = displayText
      // Headers
      .replace(/^### (.*$)/gm, '▸ $1')
      .replace(/^## (.*$)/gm, '▸▸ $1')
      .replace(/^# (.*$)/gm, '▸▸▸ $1')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '$1')
      // Italic
      .replace(/\*(.*?)\*/g, '$1')
      // Code
      .replace(/`(.*?)`/g, '⌨ $1')
      // Checkboxes
      .replace(/- \[ \]/g, '☐')
      .replace(/- \[x\]/g, '☑')
      // Bullets
      .replace(/^- /gm, '• ')
      // Numbers (basic)
      .replace(/^\d+\. /gm, '→ ')
      // Links
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '🔗 $1');

    return displayText;
  };

  // Convert display format back to markdown
  const convertFromDisplayFormat = (text: string): string => {
    let markdownText = text;
    
    // Convert visual format back to markdown
    markdownText = markdownText
      // Headers
      .replace(/^▸▸▸ (.*$)/gm, '# $1')
      .replace(/^▸▸ (.*$)/gm, '## $1')
      .replace(/^▸ (.*$)/gm, '### $1')
      // Checkboxes
      .replace(/☑/g, '- [x]')
      .replace(/☐/g, '- [ ]')
      // Bullets
      .replace(/^• /gm, '- ')
      // Numbers
      .replace(/^→ /gm, '1. ')
      // Code
      .replace(/⌨ (.*?)(?=\s|$)/g, '`$1`')
      // Links (this is tricky, keeping simple)
      .replace(/🔗 ([^\n]*)/g, '[$1](url)');

    return markdownText;
  };

  // Handle toolbar button press with proper selection handling
  const handleToolbarAction = (button: ToolbarButton) => {
    const currentContent = content;
    const { start, end } = selection;
    let newContent = currentContent;
    let newStart = start;
    let newEnd = end;

    switch (button.id) {
      case "bold":
        if (start === end) {
          // No selection, insert at cursor
          const before = currentContent.substring(0, start);
          const after = currentContent.substring(start);
          newContent = before + "**bold text**" + after;
          newStart = start + 2;
          newEnd = start + 11; // Select "bold text"
        } else {
          // Wrap selection
          const before = currentContent.substring(0, start);
          const selectedText = currentContent.substring(start, end);
          const after = currentContent.substring(end);
          newContent = before + "**" + selectedText + "**" + after;
          newStart = start + 2;
          newEnd = end + 2;
        }
        break;

      case "italic":
        if (start === end) {
          const before = currentContent.substring(0, start);
          const after = currentContent.substring(start);
          newContent = before + "*italic text*" + after;
          newStart = start + 1;
          newEnd = start + 12; // Select "italic text"
        } else {
          const before = currentContent.substring(0, start);
          const selectedText = currentContent.substring(start, end);
          const after = currentContent.substring(end);
          newContent = before + "*" + selectedText + "*" + after;
          newStart = start + 1;
          newEnd = end + 1;
        }
        break;

      case "heading":
      case "subheading":
        // Find start of current line
        const beforeCursor = currentContent.substring(0, start);
        const lineStart = beforeCursor.lastIndexOf('\n') + 1;
        const before = currentContent.substring(0, lineStart);
        const afterLine = currentContent.substring(lineStart);
        newContent = before + button.action + afterLine;
        newStart = start + button.action.length;
        newEnd = end + button.action.length;
        break;

      case "bullet":
      case "number":
      case "checkbox":
        const beforeCursorBullet = currentContent.substring(0, start);
        const lineStartBullet = beforeCursorBullet.lastIndexOf('\n') + 1;
        const beforeBullet = currentContent.substring(0, lineStartBullet);
        const afterLineBullet = currentContent.substring(lineStartBullet);
        newContent = beforeBullet + button.action + afterLineBullet;
        newStart = start + button.action.length;
        newEnd = end + button.action.length;
        break;

      case "code":
        if (start === end) {
          const before = currentContent.substring(0, start);
          const after = currentContent.substring(start);
          newContent = before + "`code`" + after;
          newStart = start + 1;
          newEnd = start + 5; // Select "code"
        } else {
          const before = currentContent.substring(0, start);
          const selectedText = currentContent.substring(start, end);
          const after = currentContent.substring(end);
          newContent = before + "`" + selectedText + "`" + after;
          newStart = start + 1;
          newEnd = end + 1;
        }
        break;

      case "link":
        const beforeLink = currentContent.substring(0, start);
        const afterLink = currentContent.substring(end);
        const linkText = start === end ? "link text" : currentContent.substring(start, end);
        newContent = beforeLink + `[${linkText}](url)` + afterLink;
        newStart = start + 1;
        newEnd = start + 1 + linkText.length;
        break;
    }

    setNoteContent({ ...noteContent, [activeTab]: newContent });

    // Restore selection after a brief delay
    setTimeout(() => {
      if (textInputRef.current) {
        textInputRef.current.setSelection(newStart, newEnd);
        setSelection({ start: newStart, end: newEnd });
      }
    }, 10);
  };

  const handleTextChange = (text: string) => {
    setNoteContent({ ...noteContent, [activeTab]: text });
  };

  const handleSelectionChange = (event: any) => {
    const { start, end } = event.nativeEvent.selection;
    setSelection({ start, end });
  };

  // Get display content for WYSIWYG
  const displayContent = convertToDisplayFormat(content);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.pop()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>

          <TextInput
            style={styles.titleInput}
            value={noteTitle}
            onChangeText={setNoteTitle}
            placeholder={`${getTemplateTitle()} Title`}
            placeholderTextColor="#9CA3AF"
          />

          <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
            <Ionicons name="checkmark" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Compact Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsContent}
          >
            {tabs.map((tab, index) => (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.compactTab,
                  activeTab === tab.id && styles.activeCompactTab,
                  index === 0 && styles.firstTab,
                  index === tabs.length - 1 && styles.lastTab,
                ]}
                onPress={() => setActiveTab(tab.id)}
              >
                <Ionicons
                  name={tab.icon as any}
                  size={14}
                  color={activeTab === tab.id ? "#6366F1" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.compactTabText,
                    activeTab === tab.id && styles.activeCompactTabText,
                  ]}
                >
                  {tab.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Markdown Toolbar */}
        <View style={styles.toolbar}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.toolbarContent}
          >
            {toolbarButtons.map((button) => (
              <TouchableOpacity
                key={button.id}
                style={styles.toolbarButton}
                onPress={() => handleToolbarAction(button)}
                activeOpacity={0.7}
              >
                {button.label ? (
                  <Text style={[
                    styles.toolbarButtonText,
                    button.id === "bold" && styles.boldText,
                    button.id === "italic" && styles.italicText,
                  ]}>
                    {button.label}
                  </Text>
                ) : (
                  <Ionicons name={button.icon as any} size={16} color="#4B5563" />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Note Editor - WYSIWYG Style */}
        <View style={styles.editorContainer}>
          <ScrollView style={styles.editorScroll}>
            <TextInput
              ref={textInputRef}
              style={styles.editor}
              multiline
              value={content}
              onChangeText={handleTextChange}
              onSelectionChange={handleSelectionChange}
              placeholder="Start writing your notes here..."
              placeholderTextColor="#9CA3AF"
              textAlignVertical="top"
              scrollEnabled={false}
              selection={selection}
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backButton: {
    padding: 4,
    marginRight: 12,
  },
  titleInput: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#1F2937",
    paddingVertical: 8,
  },
  saveButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
  },
  tabsContainer: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  tabsContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  compactTab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 2,
    backgroundColor: "#F9FAFB",
  },
  firstTab: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  lastTab: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    marginRight: 0,
  },
  activeCompactTab: {
    backgroundColor: "#EEF2FF",
    borderTopWidth: 2,
    borderTopColor: "#6366F1",
  },
  compactTabText: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "500",
    color: "#6B7280",
  },
  activeCompactTabText: {
    color: "#6366F1",
  },
  toolbar: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingVertical: 8,
  },
  toolbarContent: {
    paddingHorizontal: 12,
  },
  toolbarButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 2,
  },
  toolbarButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4B5563",
  },
  boldText: {
    fontWeight: "800",
  },
  italicText: {
    fontStyle: "italic",
  },
  editorContainer: {
    flex: 1,
    margin: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  editorScroll: {
    flex: 1,
  },
  editor: {
    flex: 1,
    minHeight: 400,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    color: "#1F2937",
    textAlignVertical: "top",
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
});

export default NoteEditorScreen;