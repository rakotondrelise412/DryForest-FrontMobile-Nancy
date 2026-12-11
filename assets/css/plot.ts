import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    backgroundColor: "#fff" 
  },
  title: { 
    fontSize: 20, 
    fontWeight: "700", 
    marginBottom: 12, 
    textAlign: "center" 
  },
  label: { 
    fontSize: 14, 
    fontWeight: "600", 
    marginBottom: 6 
  },
  
  actionButton: {
      backgroundColor: "#f0f0f0",
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: 6,
      alignItems: "center",
  },
  actionButtonText: {
      fontSize: 12,
      fontWeight: "500",
      color: "#333",
  },
  
  // Text Input
  textInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#f8f8f8",
  },
  
  // Simple Number Input
  numberInput: {
    backgroundColor: "#f8f8f8",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },

  // Area
  areaContainer: {
    backgroundColor: "#e8f4ff",
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  areaLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#007AFF",
    marginBottom: 4,
  },
  areaValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#007AFF",
  },
  
  // Submit
  submitContainer: { 
    marginTop: 24, 
    gap: 12 
  },
  
  // Messages
  errorText: { 
    color: "red", 
    marginBottom: 8, 
    textAlign: "center" 
  },
  successText: { 
    color: "green", 
    marginBottom: 8, 
    textAlign: "center" 
  }
});
