import { Stack } from "expo-router";

export default function GerminationLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Liste des suivis de germination" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Nouvelle suivie",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}