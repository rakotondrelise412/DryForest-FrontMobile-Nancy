// components/Header.tsx
import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthContext } from "@/src/contexts/AuthContext";

type Props = {
  title?: string;
  username?: string;
  logo?: any;
};

export default function Header({ title = "Dry Forest", username, logo }: Props) {
  const { user, handleLogout } = useAuthContext();

  const displayUsername = user?.username || username || "Utilisateur";

  return (
    <View style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity onPress={handleLogout} style={styles.left}>
          <Ionicons name="log-out-outline" size={26} color="#fff" />
        </TouchableOpacity>

        <View style={styles.center}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.username}>{displayUsername}</Text>
        </View>

        <View style={styles.right}>
          {logo ? (
            <Image source={logo} style={styles.logo} resizeMode="contain" />
          ) : (
            // Placeholder carré si pas de logo
            <View style={styles.logoPlaceholder} />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: "#C36922",
  },
  container: {
    height: 90,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,

  },
  left: {
    width: 50,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  center: {
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: 6,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  username: {
    color: "#fff",
    fontSize: 13,
    opacity: 0.9,
  },
  right: {
    width: 70,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  logo: {
    width: 100,
    height: 40,
    borderRadius: 6,
  },
  logoPlaceholder: {
    width: 44,
    height: 32,
    backgroundColor: "#fff2",
    borderRadius: 4,
  },
});
