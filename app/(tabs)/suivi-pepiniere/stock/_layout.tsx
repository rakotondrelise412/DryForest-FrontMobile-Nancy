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
          title: "Stock de graine" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Nouvelle stock",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}