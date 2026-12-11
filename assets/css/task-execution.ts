import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: "#fff" 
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

    scrollContent: {
        padding: 16,
        flexGrow: 1,
    },
    title: { fontSize: 20, fontWeight: "700", marginBottom: 12, textAlign: "center" },
    label: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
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
    loader: { marginVertical: 20 },
    
    // Tasks
    tasksContainer: { marginBottom: 20 },
    taskCard: {
        backgroundColor: "#f8f8f8",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#e0e0e0",
    },
    taskName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
    taskType: { fontSize: 12, color: "#666", marginBottom: 12 },
    
    // Boolean Input
    row: { flexDirection: "row", gap: 8 },

    booleanButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f8f8',
    alignItems: 'center',
    marginHorizontal: 4,
    },
    booleanButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
    },
    booleanText: {
    color: '#666',
    fontWeight: '600',
    },
    booleanTextActive: {
    color: '#fff',
    fontWeight: '600',
    },

    // Number Input
    numberInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    numberButton: {
        backgroundColor: "#007AFF",
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    numberButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
    numberDisplay: {
        minWidth: 60,
        height: 40,
        backgroundColor: "#fff",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#e0e0e0",
        alignItems: "center",
        justifyContent: "center",
    },
    numberDisplayText: {
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
    },
    manualInputButton: {
        backgroundColor: "#34C759",
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 8,
    },
    manualInputButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    
    // Submit
    submitContainer: { marginTop: 18, gap: 12 },
    
    // Messages
    errorText: { color: "red", marginBottom: 8, textAlign: "center" },
    successText: { color: "green", marginBottom: 8, textAlign: "center" },
    
    // Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: "white",
        borderRadius: 12,
        padding: 20,
        width: "80%",
        alignItems: "center",
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 16,
    },
    textInput: {
        borderWidth: 1,
        borderColor: "#e0e0e0",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        width: "100%",
        textAlign: "center",
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: "row",
        gap: 12,
        width: "100%",
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    cancelButton: {
        backgroundColor: "#f0f0f0",
    },
    confirmButton: {
        backgroundColor: "#007AFF",
    },
    cancelButtonText: {
        color: "#333",
        fontWeight: "600",
    },
    confirmButtonText: {
        color: "#fff",
        fontWeight: "600",
    },
    numberInput: {
      backgroundColor: '#f8f8f8',
      borderWidth: 1,
      borderColor: '#e0e0e0',
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      fontWeight: '600',
      textAlign: 'center',
      minWidth: 80,
      color: '#333',
    },
    numberInputText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    },
    otherSection: {
    marginTop: 25,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: "#e9ecef",
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#495057",
  },
  addOtherButton: {
    backgroundColor: "#28a745",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addOtherText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  otherContainer: {
    marginTop: 8,
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: 'top',
    backgroundColor: "#f8f9fa",
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  quantityLabel: {
    fontSize: 14,
    marginRight: 8,
    color: "#666",
  },
  quantityInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 4,
    padding: 8,
    width: 80,
    textAlign: 'center',
    backgroundColor: "#fff",
  },
  errorDescri: {
    color: 'red',
    fontSize: 14,
    marginTop: 4,
    marginLeft: 8,
  }
});
