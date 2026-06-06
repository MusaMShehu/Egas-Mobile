import { Stack } from 'expo-router';

export default function AdminProductsLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: '#2E8B57' },
      headerTintColor: '#FFFFFF',
    }}>
      <Stack.Screen name="index" options={{ title: 'Products Management' }} />
      <Stack.Screen name="create" options={{ title: 'Create Product' }} />
      <Stack.Screen name="[id]" options={{ title: 'Edit Product' }} />
    </Stack>
  );
}