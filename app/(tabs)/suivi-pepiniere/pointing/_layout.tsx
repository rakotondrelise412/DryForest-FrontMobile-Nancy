import { Stack } from "expo-router";

export default function PlottingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Liste des pointages" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Nouvelle pointage",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}