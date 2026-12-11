import { Stack } from "expo-router";

export default function PlotLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Liste des parcelles" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Nouvelle parcelle",
        //   presentation: "modal"
        }} 
      />
      <Stack.Screen 
        name="capacityForm" 
        options={{ 
          title: "Nouvelle capacité",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}