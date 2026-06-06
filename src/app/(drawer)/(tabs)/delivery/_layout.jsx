// app/(tabs)/delivery/_layout.jsx
import { Stack } from 'expo-router';
import { useTheme } from '../../../../contexts/ThemeContext';

export default function DeliveryLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: 'bold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{ 
          title: 'Deliveries',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{ 
          title: 'Delivery Details',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="remnant"
        options={{ 
          title: 'Remnant Gas',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="confirm/[id]"
        options={{ 
          title: 'Confirm Delivery',
          headerShown: false,
        }}
      />
    </Stack>
  );
}