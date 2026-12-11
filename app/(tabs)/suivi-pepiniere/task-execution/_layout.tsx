import { Stack } from "expo-router";

export default function StockLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Tâches effectuées" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Autres tâches effectués",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}