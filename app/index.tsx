// app/index.tsx
import { Redirect } from "expo-router";
import { View, ActivityIndicator, Text } from "react-native";
import { useAuthContext } from "@/src/contexts/AuthContext";
import { useConfig } from "@/src/hooks/config.hook";
import { useEffect } from "react";

export default function Index() {
  const { isInitializing, isAuthenticated } = useAuthContext();
  const { isConfigChecked, hasConfig, checkConfig } = useConfig();

  useEffect(() => {
    checkConfig();
  }, []);

  if (isInitializing || !isConfigChecked) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: '#C36922' 
      }}>
        <ActivityIndicator size="large" color="white" />
        <Text style={{ color: 'white', marginTop: 10 }}>
          Chargement...
        </Text>
      </View>
    );
  }

  if (!hasConfig) {
    return <Redirect href="/config" />
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}