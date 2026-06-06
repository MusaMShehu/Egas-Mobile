import { Stack } from 'expo-router';

export default function AdminSubscriptionsLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#2E8B57' },
      headerTintColor: '#FFFFFF',
    }}>
      <Stack.Screen name="index" options={{ title: 'Subscriptions Management' }} />
      <Stack.Screen name="[id]" options={{ title: 'Subscription Details' }} />
    </Stack>
  );
}