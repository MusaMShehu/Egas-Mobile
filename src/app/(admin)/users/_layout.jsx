import { Stack } from 'expo-router';

export default function AdminUsersLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#2E8B57' },
      headerTintColor: '#FFFFFF',
    }}>
      <Stack.Screen name="index" options={{ title: 'Users Management' }} />
      <Stack.Screen name="[id]" options={{ title: 'User Details' }} />
    </Stack>
  );
}