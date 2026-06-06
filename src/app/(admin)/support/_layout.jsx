import { Stack } from 'expo-router';

export default function AdminSupportLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#2E8B57' },
      headerTintColor: '#FFFFFF',
    }}>
      <Stack.Screen name="index" options={{ title: 'Support Tickets' }} />
      <Stack.Screen name="[id]" options={{ title: 'Ticket Details' }} />
    </Stack>
  );
}