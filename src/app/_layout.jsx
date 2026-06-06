// import { Slot } from 'expo-router';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { useEffect, useState } from 'react';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { ThemeProvider } from '../contexts/ThemeContext';
// import { ToastProvider } from '../contexts/ToastContext';
// import useAuthStore from '../stores/authStore';
// import { SplashScreen } from 'expo-router';

// SplashScreen.preventAutoHideAsync();

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       retry: 3,
//       staleTime: 5 * 60 * 1000,
//       refetchOnWindowFocus: false,
//     },
//   },
// });

// export default function RootLayout() {
//   const { initialize, isInitialized } = useAuthStore();

//   useEffect(() => {
//     initialize();
//   }, []);

//   useEffect(() => {
//     if (isInitialized) {
//       SplashScreen.hideAsync();
//     }
//   }, [isInitialized]);

//   if (!isInitialized) {
//     return null;
//   }

//   return (
//     <QueryClientProvider client={queryClient}>
//       <SafeAreaProvider>
//         <ThemeProvider>
//           <ToastProvider>
//             <Slot />
//           </ToastProvider>
//         </ThemeProvider>
//       </SafeAreaProvider>
//     </QueryClientProvider>
//   );
// }


























// app/_layout.jsx - Update root layout to use drawer as main layout
import { Slot } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ToastProvider } from '../contexts/ToastContext';
import useAuthStore from '../stores/authStore';
import { SplashScreen } from 'expo-router';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout() {
  const { initialize, isInitialized, isAuthenticated } = useAuthStore();

  useEffect(() => {
    initialize();
  }, []);

  useEffect(() => {
    if (isInitialized) {
      SplashScreen.hideAsync();
    }
  }, [isInitialized]);

  if (!isInitialized) {
    return null;
  }

  // If authenticated, use drawer layout, otherwise use auth layout
  if (isAuthenticated) {
    return (
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <ThemeProvider>
            <ToastProvider>
              <StatusBar style="dark" />
              <Slot />
            </ToastProvider>
          </ThemeProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <ThemeProvider>
          <ToastProvider>
            <StatusBar style="dark" />
            <Slot />
          </ToastProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}