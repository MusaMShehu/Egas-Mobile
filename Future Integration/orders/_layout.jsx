import { Stack } from 'expo-router';

export default function OrdersLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#1F2937',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'My Orders' }} />
      <Stack.Screen name="[id]" options={{ title: 'Order Details' }} />
      <Stack.Screen name="create" options={{ title: 'Checkout' }} />
      <Stack.Screen name="pay" options={{ 
        title: 'Payment',
        headerStyle: { backgroundColor: '#2E8B57' },
        headerTintColor: '#FFFFFF',
      }} />
    </Stack>
  );
}