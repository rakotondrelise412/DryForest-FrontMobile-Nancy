import { Redirect, Stack, usePathname } from "expo-router";
import Header from "@/app/components/Header";
import { useAuthContext } from "@/src/contexts/AuthContext";
import { useRole } from "@/src/hooks/role.hook";
import { ActivityIndicator, Alert, BackHandler, View } from "react-native";
import { useEffect } from "react";
import { useConfig } from "@/src/hooks/config.hook";

const LOGO = require("@/assets/img/Home Dry Forest.png");

export default function TabLayout() {
  const { isAuthenticated, loading } = useAuthContext();
  const { isPatrouilleur } = useRole();
  const { isNursery, isReforestation, loadStoredConfig } = useConfig();
  const pathname = usePathname();

  useEffect(() => {
    loadStoredConfig();

    const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
      Alert.alert(
        "Quitter l'application",
        "Voulez-vous fermer Dry Forest ?",
        [
          { 
            text: "Annuler", 
            style: "cancel",
            onPress: () => console.log("Annulation")
          },
          { 
            text: "Quitter", 
            style: "destructive",
            onPress: () => {
              BackHandler.exitApp();
            }
          }
        ]
      );
      return true;
    });

    return () => backHandler.remove();
  }, [loadStoredConfig]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );

  }

  if (!isAuthenticated) {
    return <Redirect href={'/(auth)/login'}/>
  }

  if (isNursery&& !pathname.includes('suivi-pepiniere')) {
    return <Redirect href={'/(tabs)/suivi-pepiniere' as any}/>
  } 
  if (isReforestation && isPatrouilleur && !pathname.includes('patrouille')) {
    return <Redirect href={'/(tabs)/patrouille' as any}/>
  }

  return (
    <Stack>

      <Stack.Screen
        name="index"
        options={{
          header: () => <Header title="Accueil" username="Utilisateur" logo={LOGO} />,
        }}
      />
      
      <Stack.Screen name="reboisement" options={{ headerShown: false }} />
      
      <Stack.Screen name="patrouille" options={{ headerShown: false }} />
      
      <Stack.Screen name="suivi-pepiniere" options={{ headerShown: false }} />
      
    </Stack>
  );

}
