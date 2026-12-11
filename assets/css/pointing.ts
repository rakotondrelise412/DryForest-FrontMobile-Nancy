import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  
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

  input: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  readOnlyInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#f8f8f8", // Fond gris pour indiquer le non-éditable
  },
  inputText: {
    fontSize: 16,
    color: "#333", // Couleur normale (pas grisée)
  },
  row: { flexDirection: "row", gap: 8 },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  typeButtonActive: {
    backgroundColor: "#007AFF",
    borderColor: "#0066d6",
  },
  typeText: { color: "#333", fontWeight: "600" },
  typeTextActive: { color: "#fff", fontWeight: "700" },
  pickerWrapper: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    overflow: "hidden",
  },
  picker: {
    height: 48,
    width: "100%",
  },
  helper: { fontSize: 12, color: "#666" },
  errorText: { color: "red", marginBottom: 8 },
  successText: { color: "green", marginBottom: 8 },
});