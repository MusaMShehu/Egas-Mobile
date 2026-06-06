// app/(tabs)/subscriptions/plans/_layout.jsx
import { Stack } from 'expo-router';
import { useTheme } from '../../../../contexts/ThemeContext';

export default function PlansLayout() {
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
          title: 'Subscription Plans',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{ 
          title: 'Plan Details',
          headerShown: false,
        }}
      />
    </Stack>
  );
}