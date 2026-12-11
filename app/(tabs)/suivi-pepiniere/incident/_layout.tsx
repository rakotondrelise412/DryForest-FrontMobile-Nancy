import { Stack } from "expo-router";

export default function IncidentLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Liste des incidents" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Nouvelle incident produit",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}