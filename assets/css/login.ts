import { StyleSheet } from "react-native";

export default StyleSheet.create({
  statusContainer: {
    marginBottom: 15,
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  buttonDisabled: {
    backgroundColor: "#A0A0A0", // Gris quand désactivé
  },
  container: {
    flex: 1,
    backgroundColor: "#955138",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loginContainer: {
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    color: "#FFFFFF",
    marginBottom: 30,
  },
  treeImage: {
    width: 300,
    height: 150,
    marginBottom: 40,
    opacity: 0.9,
  },
  input: {
    width: "80%",
    height: 50,
    backgroundColor: "#F9AC5E",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    color: "#FFFFFF",
    fontSize: 16,
    elevation: 2,
  },
  button: {
    backgroundColor: "#C36922",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 3,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
