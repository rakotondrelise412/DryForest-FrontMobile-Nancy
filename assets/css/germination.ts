import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#fff" },
    title: { fontSize: 20, fontWeight: "700", marginBottom: 12, textAlign: "center" },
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

    submitContainer: { marginTop: 24 },
    errorText: { color: "red", marginBottom: 8, textAlign: "center" },
    successText: { color: "green", marginBottom: 8, textAlign: "center" },
    numberInput: {
        backgroundColor: "#f8f8f8",
        borderWidth: 1,
        borderColor: "#e0e0e0",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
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
    singlePlottingContainer: {
        backgroundColor: '#f0f8ff',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#d1e7ff',
    },
        singlePlottingText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1a365d',
    },
    autoSelectedText: {
        fontSize: 12,
        color: '#666',
        fontStyle: 'italic',
        marginTop: 4,
    },
        noDataText: {
        textAlign: 'center',
        color: '#666',
        fontStyle: 'italic',
        padding: 16,
    },
    errorInput: {
        borderColor: 'red',
        borderWidth: 2,
    },
    errorQtyText: {
        color: 'red',
        fontSize: 14,
        marginTop: 4,
        marginLeft: 8,
    }
});
