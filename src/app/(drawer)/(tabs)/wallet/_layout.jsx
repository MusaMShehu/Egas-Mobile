// import { Stack } from 'expo-router';

// export default function WalletLayout() {
//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: '#FFFFFF' },
//         headerTintColor: '#1F2937',
//         headerTitleStyle: { fontWeight: 'bold' },
//       }}
//     >
//       <Stack.Screen name="index" options={{ headerShown: false }} />
//       <Stack.Screen name="top-up" options={{ headerShown: false }} />
//       <Stack.Screen name="pay" options={{ headerShown: false }} />
//     </Stack>
//   );
// }













// // app/(tabs)/wallet/_layout.jsx
// import { Stack } from 'expo-router';

// export default function WalletLayout() {
//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: '#FFFFFF' },
//         headerTintColor: '#1F2937',
//         headerTitleStyle: { fontWeight: 'bold' },
//       }}
//     >
//       <Stack.Screen name="index" options={{ headerShown: false }} />
//       <Stack.Screen name="top-up" options={{ headerShown: false }} />
//       <Stack.Screen name="pay" options={{ headerShown: false }} />
//       <Stack.Screen name="callback" options={{ headerShown: false }} />
//     </Stack>
//   );
// }



















// app/(tabs)/wallet/_layout.jsx
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';

export default function WalletLayout() {
  const router = useRouter();

  useEffect(() => {
    // Handle deep links for payment callbacks
    const handleDeepLink = ({ url }) => {
      if (url) {
        const { queryParams } = Linking.parse(url);
        if (queryParams.reference || queryParams.status === 'success') {
          router.push({
            pathname: '/(tabs)/wallet/callback',
            params: queryParams,
          });
        }
      }
    };

    // Add event listener for deep links
    const subscription = Linking.addEventListener('url', handleDeepLink);

    // Check if app was opened from a deep link
    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#1F2937',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="top-up" options={{ headerShown: false }} />
      <Stack.Screen name="pay" options={{ headerShown: false }} />
      <Stack.Screen name="callback" options={{ headerShown: false }} />
    </Stack>
  );
}