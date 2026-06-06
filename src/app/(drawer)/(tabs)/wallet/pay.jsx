// // app/(tabs)/wallet/pay.jsx
// import { WebView } from 'react-native-webview';
// import { View, ActivityIndicator, StyleSheet } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useVerifyTopup } from '../../../../hooks/useWallet';
// import { useState } from 'react';
// import Header from '../../../../components/common/Header';

// export default function WalletPayment() {
//   const { url, reference } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const verifyTopup = useVerifyTopup();
//   const [isVerifying, setIsVerifying] = useState(false);

//   const handleNavigationChange = async (navState) => {
//     const { url: currentUrl } = navState;
    
//     if (
//       currentUrl.includes('callback') ||
//       currentUrl.includes('/verify') ||
//       currentUrl.includes('success')
//     ) {
//       if (!isVerifying) {
//         setIsVerifying(true);
//         try {
//           await verifyTopup.mutateAsync(reference);
//           showToast('Wallet topped up successfully!', 'success');
//           router.replace('/(tabs)/wallet');
//         } catch (error) {
//           showToast('Payment verification failed', 'error');
//           setIsVerifying(false);
//         }
//       }
//     }
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Payment" showBack={true} />
//       <WebView
//         source={{ uri: url }}
//         onNavigationStateChange={handleNavigationChange}
//         startInLoadingState
//         renderLoading={() => (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator size="large" color={colors.primary} />
//           </View>
//         )}
//         javaScriptEnabled
//         domStorageEnabled
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   loadingContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });























// // app/(tabs)/wallet/pay.jsx
// import { WebView } from 'react-native-webview';
// import { View, ActivityIndicator, StyleSheet, Alert } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useVerifyTopup } from '../../../../hooks/useWallet';
// import { useState, useRef } from 'react';
// import Header from '../../../../components/common/Header';

// export default function WalletPayment() {
//   const { url, reference } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const verifyTopup = useVerifyTopup();
//   const [isVerifying, setIsVerifying] = useState(false);
//   const webViewRef = useRef(null);

//   const handleNavigationChange = async (navState) => {
//     const { url: currentUrl } = navState;
    
//     // Check for successful payment indicators
//     const isSuccess = currentUrl.includes('callback') ||
//       currentUrl.includes('success') ||
//       currentUrl.includes('payment-success') ||
//       currentUrl.includes('reference=');
    
//     if (isSuccess && !isVerifying) {
//       setIsVerifying(true);
      
//       try {
//         await verifyTopup.mutateAsync(reference);
//         showToast('Wallet topped up successfully!', 'success');
//         // Navigate back to wallet after a short delay
//         setTimeout(() => {
//           router.replace('/(tabs)/wallet');
//         }, 1500);
//       } catch (error) {
//         const errorMessage = error.response?.data?.message || 'Payment verification failed';
//         showToast(errorMessage, 'error');
//         setIsVerifying(false);
        
//         // Offer retry option
//         Alert.alert(
//           'Verification Failed',
//           'We could not verify your payment. Please check your transaction history.',
//           [
//             { text: 'Go to Wallet', onPress: () => router.replace('/(tabs)/wallet') },
//             { text: 'Retry', onPress: () => setIsVerifying(false) },
//           ]
//         );
//       }
//     }
    
//     // Handle cancellation
//     if (currentUrl.includes('cancel') || currentUrl.includes('cancelled')) {
//       Alert.alert(
//         'Payment Cancelled',
//         'You cancelled the payment process.',
//         [{ text: 'OK', onPress: () => router.back() }]
//       );
//     }
//   };

//   const handleError = (syntheticEvent) => {
//     const { nativeEvent } = syntheticEvent;
//     console.error('WebView error:', nativeEvent);
//     showToast('Failed to load payment page', 'error');
//   };

//   if (!url) {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
//         <ActivityIndicator size="large" color={colors.primary} />
//         <Header title="Payment" showBack={true} />
//       </View>
//     );
//   }

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Complete Payment" showBack={true} />
//       <WebView
//         ref={webViewRef}
//         source={{ uri: url }}
//         onNavigationStateChange={handleNavigationChange}
//         onError={handleError}
//         startInLoadingState
//         renderLoading={() => (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator size="large" color={colors.primary} />
//           </View>
//         )}
//         javaScriptEnabled
//         domStorageEnabled
//         thirdPartyCookiesEnabled
//         sharedCookiesEnabled
//       />
//       {isVerifying && (
//         <View style={styles.verifyingOverlay}>
//           <ActivityIndicator size="large" color={colors.primary} />
//           <View style={[styles.verifyingCard, { backgroundColor: colors.surface }]}>
//             <ActivityIndicator size="small" color={colors.primary} />
//           </View>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   loadingContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   verifyingOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   verifyingCard: {
//     marginTop: 20,
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//   },
// });
















// // app/(tabs)/wallet/pay.jsx
// import { WebView } from 'react-native-webview';
// import { View, ActivityIndicator, StyleSheet } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import Header from '../../../../components/common/Header';

// export default function WalletPayment() {
//   const { url, reference, amount } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();

//   const handleNavigationChange = (navState) => {
//     const { url: currentUrl } = navState;
    
//     // Check for successful payment callback
//     if (currentUrl.includes('callback') || currentUrl.includes('payment-success')) {
//       // Navigate to callback page with reference
//       router.replace({
//         pathname: '/(tabs)/wallet/callback',
//         params: { reference, amount },
//       });
//     }
    
//     // Handle cancellation
//     if (currentUrl.includes('cancel') || currentUrl.includes('cancelled')) {
//       router.replace({
//         pathname: '/(tabs)/wallet/callback',
//         params: { status: 'cancelled' },
//       });
//     }
//   };

//   if (!url) {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
//         <ActivityIndicator size="large" color={colors.primary} />
//         <Header title="Payment" showBack={true} />
//       </View>
//     );
//   }

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Complete Payment" showBack={true} />
//       <WebView
//         source={{ uri: url }}
//         onNavigationStateChange={handleNavigationChange}
//         startInLoadingState
//         renderLoading={() => (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator size="large" color={colors.primary} />
//           </View>
//         )}
//         javaScriptEnabled
//         domStorageEnabled
//         thirdPartyCookiesEnabled
//         sharedCookiesEnabled
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   loadingContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });




















// app/(tabs)/wallet/pay.jsx
import { WebView } from 'react-native-webview';
import { View, Text, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../../../../contexts/ThemeContext';
import { useToast } from '../../../../contexts/ToastContext';
import { useVerifyTopup } from '../../../../hooks/useWallet';
import { useState, useRef } from 'react';
import Header from '../../../../components/common/Header';

export default function WalletPayment() {
  const { url, reference, amount } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const verifyTopup = useVerifyTopup();
  const [isVerifying, setIsVerifying] = useState(false);
  const [webViewError, setWebViewError] = useState(false);
  const webViewRef = useRef(null);

  // Function to check if URL indicates payment success
  const isPaymentSuccess = (urlString) => {
    const successIndicators = [
      'callback',
      'success',
      'payment-success',
      'payment/verify',
      '/complete',
      'reference=',
      'trxref='
    ];
    return successIndicators.some(indicator => urlString.includes(indicator));
  };

  // Function to check if URL indicates payment cancellation
  const isPaymentCancelled = (urlString) => {
    const cancelIndicators = [
      'cancel',
      'cancelled',
      'payment-cancel',
      'close'
    ];
    return cancelIndicators.some(indicator => urlString.includes(indicator));
  };

  const handleNavigationChange = async (navState) => {
    const { url: currentUrl } = navState;
    
    // Handle successful payment
    if (isPaymentSuccess(currentUrl) && !isVerifying) {
      setIsVerifying(true);
      
      try {
        // Verify payment with backend
        const response = await verifyTopup.mutateAsync(reference);
        
        if (response.data?.success || response.success) {
          showToast('Wallet topped up successfully!', 'success');
          // Navigate to success callback
          router.replace({
            pathname: '/(tabs)/wallet/callback',
            params: {
              reference: reference,
              amount: amount,
              status: 'success',
              type: 'wallet',
            },
          });
        } else {
          throw new Error('Verification failed');
        }
      } catch (error) {
        console.error('Verification error:', error);
        setIsVerifying(false);
        
        // Offer retry or manual check
        Alert.alert(
          'Verification Pending',
          'Your payment may have been processed but we need to verify it. You can check your transaction history.',
          [
            { 
              text: 'Check Wallet', 
              onPress: () => router.replace('/(tabs)/wallet') 
            },
            { 
              text: 'Retry Verification', 
              onPress: () => handleNavigationChange(navState) 
            },
          ]
        );
      }
    }
    
    // Handle cancellation
    if (isPaymentCancelled(currentUrl) && !isVerifying) {
      router.replace({
        pathname: '/(tabs)/wallet/callback',
        params: { status: 'cancelled' },
      });
    }
  };

  const handleError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.error('WebView error:', nativeEvent);
    setWebViewError(true);
    
    Alert.alert(
      'Connection Error',
      'Failed to load payment page. Please check your internet connection and try again.',
      [
        { text: 'Go Back', onPress: () => router.back() },
        { text: 'Retry', onPress: () => webViewRef.current?.reload() },
      ]
    );
  };

  const handleHttpError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    if (nativeEvent.statusCode >= 400) {
      console.error('HTTP Error:', nativeEvent.statusCode);
      showToast('Payment service unavailable', 'error');
    }
  };

  if (!url) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Header title="Payment" showBack={true} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Complete Payment" showBack={!isVerifying} />
      
      <WebView
        ref={webViewRef}
        source={{ uri: url }}
        onNavigationStateChange={handleNavigationChange}
        onError={handleError}
        onHttpError={handleHttpError}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        )}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        cacheEnabled={true}
        incognito={false}
        allowsBackForwardNavigationGestures={true}
      />
      
      {/* Verification Overlay */}
      {isVerifying && (
        <View style={styles.verifyingOverlay}>
          <View style={[styles.verifyingCard, { backgroundColor: colors.surface }]}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.verifyingText, { color: colors.text }]}>
              Verifying Payment...
            </Text>
            <Text style={[styles.verifyingSubText, { color: colors.textSecondary }]}>
              Please don't close this screen
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  verifyingCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  verifyingText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 4,
  },
  verifyingSubText: {
    fontSize: 12,
    textAlign: 'center',
  },
});