import { Stack } from 'expo-router';

export default function AdminDeliveryLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#2E8B57' },
      headerTintColor: '#FFFFFF',
    }}>
      <Stack.Screen name="index" options={{ title: 'Deliveries Management' }} />
    </Stack>
  );
}