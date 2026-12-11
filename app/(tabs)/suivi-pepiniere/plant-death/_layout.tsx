import { Stack } from "expo-router";

export default function PlantDeathLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Liste des suivis de plants morts" 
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