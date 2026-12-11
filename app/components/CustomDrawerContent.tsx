// app/components/CustomDrawerContent.tsx
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { useAuthContext } from "@/src/contexts/AuthContext";

export function CustomDrawerContent(props: any) {
  const { handleLogout } = useAuthContext();

  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: "#C36922" }}>
      <DrawerItemList {...props} />
      
      {/* Ligne de séparation */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity 
          onPress={handleLogout}
          style={styles.logoutButton}
        >
          <Ionicons name="log-out-outline" size={24} color="#fff" />
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  logoutContainer: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.3)",
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "500",
  },
});