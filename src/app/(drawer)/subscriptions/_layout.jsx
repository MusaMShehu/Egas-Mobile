// // app/(tabs)/subscriptions/_layout.jsx
// import { Stack } from 'expo-router';
// import { useTheme } from '../../../contexts/ThemeContext';

// export default function SubscriptionsLayout() {
//   const { colors } = useTheme();

//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: colors.surface },
//         headerTintColor: colors.text,
//         headerTitleStyle: { fontWeight: 'bold' },
//         headerShadowVisible: false,
//       }}
//     >
//       <Stack.Screen
//         name="index"
//         options={{ 
//           title: 'My Subscriptions',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="[id]"
//         options={{ 
//           title: 'Subscription Details',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="plans"
//         options={{ 
//           title: 'Subscription Plans',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="plans/[id]"
//         options={{ 
//           title: 'Plan Details',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="create"
//         options={{ 
//           title: 'Create Subscription',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="pay"
//         options={{ 
//           title: 'Payment',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="callback"
//         options={{ 
//           title: 'Payment Success',
//           headerShown: false,
//         }}
//       />
//     </Stack>
//   );
// }




















// // app/(tabs)/subscriptions/_layout.jsx
// import { Stack } from 'expo-router';
// import { useTheme } from '../../../contexts/ThemeContext';

// export default function SubscriptionsLayout() {
//   const { colors } = useTheme();

//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: colors.surface },
//         headerTintColor: colors.text,
//         headerTitleStyle: { fontWeight: 'bold' },
//         headerShadowVisible: false,
//       }}
//     >
//       <Stack.Screen
//         name="index"
//         options={{ 
//           title: 'My Subscriptions',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="[id]"
//         options={{ 
//           title: 'Subscription Details',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="plans"
//         options={{ 
//           title: 'Subscription Plans',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="plans/[id]"
//         options={{ 
//           title: 'Plan Details',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="create"
//         options={{ 
//           title: 'Create Subscription',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="pay"
//         options={{ 
//           title: 'Payment',
//           headerShown: false,
//         }}
//       />
//       <Stack.Screen
//         name="callback"
//         options={{ 
//           title: 'Payment Status',
//           headerShown: false,
//         }}
//       />
//     </Stack>
//   );
// }















// app/(tabs)/subscriptions/_layout.jsx
import { Stack } from 'expo-router';
import { useTheme } from '../../../contexts/ThemeContext';

export default function SubscriptionsLayout() {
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
          title: 'My Subscriptions',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{ 
          title: 'Subscription Details',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="plans"
        options={{ 
          title: 'Subscription Plans',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="plans/[id]"
        options={{ 
          title: 'Plan Details',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="create"
        options={{ 
          title: 'Create Subscription',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="pay"
        options={{ 
          title: 'Payment',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="callback"
        options={{ 
          title: 'Payment Status',
          headerShown: false,
        }}
      />
    </Stack>
  );
}