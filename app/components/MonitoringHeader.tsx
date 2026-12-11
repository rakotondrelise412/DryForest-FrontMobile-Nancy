// app/components/MonitoringHeader.tsx (similar to Header but with menu icon)
import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthContext } from "@/src/contexts/AuthContext";
import { useRole } from "@/src/hooks/role.hook";
import { useRouter } from "expo-router";

type Props = {
  title?: string;
  username?: string;
  logo?: any;
  onMenuPress: () => void;
};

export default function MonitoringHeader({ title = "Dry Forest", username, logo, onMenuPress }: Props) {
  const router = useRouter();
  const { user } = useAuthContext();

  const { isReboiseur, isAdmin } = useRole();

  const displayUsername = user?.username || username || "Utilisateur";

  const handleGoHome = () => {
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.safe}>
      <View style={styles.container}>

        {/* BOUTON MENU GAUCHE (DRAWER) */}
        <TouchableOpacity onPress={onMenuPress} style={styles.left}>
          <Ionicons name="menu-outline" size={26} color="#fff" />
        </TouchableOpacity>

        {/* ZONE CENTRALE : TITRE & USERNAME */}
        <View style={styles.center}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.username}>{displayUsername}</Text>
        </View>

        {/* ZONE DROITE : LOGO + BOUTON RETOUR SI REBOISEUR */}
        <View style={styles.rightContainer}>
          {(isReboiseur || isAdmin) && (
            <TouchableOpacity onPress={handleGoHome} style={styles.homeButton} activeOpacity={0.7}>
              <Ionicons name="home-outline" size={22} color="#fff" />
            </TouchableOpacity>
          )}

          <View style={styles.logoWrapper}>
            {logo ? (
              <Image source={logo} style={styles.logo} resizeMode="contain" />
            ) : (
              <View style={styles.logoPlaceholder} />
            )}
          </View>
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
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
    paddingBottom: 4,
  },
  center: {
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: 6,
    paddingBottom: 2,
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
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 2,
  },
  homeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 8,
    borderRadius: 20,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  logoWrapper: {
    width: 100,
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
  }
});