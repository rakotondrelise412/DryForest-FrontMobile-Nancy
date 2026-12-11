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
    disabledInput: {
        backgroundColor: '#f5f5f5',
        borderColor: '#d0d0d0',
        color: '#888',
    },
    autoSelectedText: {
        fontSize: 12,
        color: '#666',
        fontStyle: 'italic',
        marginTop: 4,
    },
    
    // Submit
    submitContainer: { 
        marginTop: 24, 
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
    }
});
