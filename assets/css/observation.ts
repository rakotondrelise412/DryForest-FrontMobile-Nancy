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

  textInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#f8f8f8",
  },
  textArea: {
    minHeight: 150,
    textAlignVertical: "top",
  },
  submitContainer: { 
    marginTop: 24, 
  },
  errorText: { 
    color: "red", 
    marginBottom: 8, 
    textAlign: "center" 
  },
  successText: { 
    color: "green", 
    marginBottom: 8, 
    textAlign: "center" 
  },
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
  input: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  inputText: { fontSize: 16, color: "#222" },
  
  imageButton: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    alignItems: "center",
  },
  imageButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007AFF",
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 8,
    color: '#666',
  },
  imagePreviewContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  imagePreview: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  imageActions: {
    flexDirection: 'row',
    gap: 12,
  },
  imageActionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButton: {
    backgroundColor: '#FF3B30',
  },
  imageActionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    marginBottom: 8,
  },
  modalOptionText: {
    fontSize: 16,
    textAlign: 'center',
  },
  cancelOption: {
    backgroundColor: '#ff3b30',
    marginTop: 8,
  },
  cancelOptionText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  }
});
