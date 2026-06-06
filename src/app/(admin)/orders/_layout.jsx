import { Stack } from 'expo-router';

export default function AdminOrdersLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#2E8B57' },
      headerTintColor: '#FFFFFF',
    }}>
      <Stack.Screen name="index" options={{ title: 'Orders Management' }} />
      <Stack.Screen name="[id]" options={{ title: 'Order Details' }} />
    </Stack>
  );
}