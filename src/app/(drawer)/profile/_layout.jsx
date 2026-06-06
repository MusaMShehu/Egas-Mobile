import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#1F2937',
        headerTitleStyle: { fontWeight: 'bold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="edit" options={{ title: 'Edit Profile', headerShown: false }} />
      <Stack.Screen name="change-password" options={{ title: 'Change Password', headerShown: false }} />
      <Stack.Screen name="preferences" options={{ title: 'Notification Preferences', headerShown: false }} />
      <Stack.Screen name="settings" options={{ title: 'Settings', headerShown: false }} />
      <Stack.Screen name="delete-account" options={{ title: 'Delete Account', headerShown: false }} />
    </Stack>
  );
}