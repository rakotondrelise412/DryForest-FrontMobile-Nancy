import { Stack } from "expo-router";

export default function ObservationLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Liste des observation" 
        }} 
      />
      <Stack.Screen 
        name="form" 
        options={{ 
          title: "Nouvelle observation aperçu",
        //   presentation: "modal"
        }} 
      />
    </Stack>
  );
}