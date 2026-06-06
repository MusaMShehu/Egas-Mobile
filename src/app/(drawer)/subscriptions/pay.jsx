// import { WebView } from 'react-native-webview';
// import { View, ActivityIndicator, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../contexts/ThemeContext';
// import { useToast } from '../../../contexts/ToastContext';
// import { subscriptionAPI } from '../../../api/endpoints';
// import { useState, useRef, useCallback } from 'react';
// import Header from '../../../components/common/Header';
// import Card from '../../../components/common/Card';

// export default function SubscriptionPayment() {
//   const { url, reference, subscriptionId } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [isVerifying, setIsVerifying] = useState(false);
//   const [webViewError, setWebViewError] = useState(false);
//   const webViewRef = useRef(null);

//   const handleNavigationChange = async (navState) => {
//     const { url: currentUrl } = navState;
    
//     // Check for success/callback URLs
//     if (
//       currentUrl.includes('/verify') ||
//       currentUrl.includes('/payment/callback') ||
//       currentUrl.includes('success') ||
//       currentUrl.includes('cancelled')
//     ) {
//       if (!isVerifying) {
//         setIsVerifying(true);
        
//         // Check if payment was cancelled
//         if (currentUrl.includes('cancelled')) {
//           showToast('Payment was cancelled', 'warning');
//           router.replace('/subscriptions');
//           return;
//         }
        
//         try {
//           // Verify payment with backend
//           const result = await subscriptionAPI.verify(reference);
          
//           if (result.success) {
//             showToast('Payment successful! Subscription created.', 'success');
            
//             // Navigate to subscription details
//             if (result.subscriptionId) {
//               router.replace(`/subscriptions/${result.subscriptionId}`);
//             } else {
//               router.replace('/subscriptions');
//             }
//           } else {
//             showToast('Payment verification failed. Please contact support.', 'error');
//             router.replace('/subscriptions');
//           }
//         } catch (error) {
//           console.error('Verification error:', error);
//           const errorMessage = error.response?.data?.message || 'Payment verification failed';
//           showToast(errorMessage, 'error');
//           router.replace('/subscriptions');
//         } finally {
//           setIsVerifying(false);
//         }
//       }
//     }
//   };

//   const handleWebViewError = (error) => {
//     console.error('WebView error:', error);
//     setWebViewError(true);
//   };

//   const handleRetry = () => {
//     setWebViewError(false);
//     if (webViewRef.current) {
//       webViewRef.current.reload();
//     }
//   };

//   const handleCancel = () => {
//     Alert.alert(
//       'Cancel Payment',
//       'Are you sure you want to cancel this payment?',
//       [
//         { text: 'No, Continue', style: 'cancel' },
//         { 
//           text: 'Yes, Cancel', 
//           style: 'destructive',
//           onPress: () => router.replace('/subscriptions')
//         },
//       ]
//     );
//   };

//   if (webViewError) {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <Header title="Payment" showBack={true} />
//         <View style={styles.errorContainer}>
//           <Card style={styles.errorCard}>
//             <Ionicons name="alert-circle-outline" size={64} color={colors.error} />
//             <Text style={[styles.errorTitle, { color: colors.text }]}>
//               Unable to Load Payment Page
//             </Text>
//             <Text style={[styles.errorMessage, { color: colors.textSecondary }]}>
//               Please check your internet connection and try again.
//             </Text>
//             <View style={styles.errorButtons}>
//               <TouchableOpacity
//                 onPress={handleRetry}
//                 style={[styles.retryButton, { backgroundColor: colors.primary }]}
//               >
//                 <Text style={styles.retryButtonText}>Try Again</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 onPress={handleCancel}
//                 style={[styles.cancelButton, { borderColor: colors.border }]}
//               >
//                 <Text style={[styles.cancelButtonText, { color: colors.textSecondary }]}>
//                   Cancel
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </Card>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header 
//         title="Complete Payment" 
//         showBack={true}
//         rightComponent={
//           <TouchableOpacity onPress={handleCancel}>
//             <Text style={[styles.cancelText, { color: colors.error }]}>Cancel</Text>
//           </TouchableOpacity>
//         }
//       />
      
//       {isVerifying && (
//         <View style={styles.verifyingOverlay}>
//           <View style={[styles.verifyingCard, { backgroundColor: colors.surface }]}>
//             <ActivityIndicator size="large" color={colors.primary} />
//             <Text style={[styles.verifyingText, { color: colors.text }]}>
//               Verifying payment...
//             </Text>
//             <Text style={[styles.verifyingSubtext, { color: colors.textSecondary }]}>
//               Please wait while we confirm your payment
//             </Text>
//           </View>
//         </View>
//       )}
      
//       <WebView
//         ref={webViewRef}
//         source={{ uri: url }}
//         onNavigationStateChange={handleNavigationChange}
//         startInLoadingState
//         renderLoading={() => (
//           <View style={styles.loadingContainer}>
//             <ActivityIndicator size="large" color={colors.primary} />
//             <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
//               Loading payment gateway...
//             </Text>
//           </View>
//         )}
//         renderError={() => (
//           <View style={styles.errorContainer}>
//             <Text style={[styles.errorText, { color: colors.error }]}>
//               Failed to load payment page
//             </Text>
//             <TouchableOpacity onPress={handleRetry}>
//               <Text style={[styles.retryText, { color: colors.primary }]}>Retry</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//         javaScriptEnabled
//         domStorageEnabled
//         thirdPartyCookiesEnabled
//         sharedCookiesEnabled
//         onError={handleWebViewError}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   cancelText: {
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   loadingContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.9)',
//   },
//   loadingText: {
//     marginTop: 12,
//     fontSize: 14,
//   },
//   verifyingOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     zIndex: 1000,
//   },
//   verifyingCard: {
//     padding: 24,
//     borderRadius: 16,
//     alignItems: 'center',
//     width: '80%',
//   },
//   verifyingText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   verifyingSubtext: {
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   errorContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   errorCard: {
//     padding: 24,
//     alignItems: 'center',
//     width: '100%',
//   },
//   errorTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   errorMessage: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 24,
//   },
//   errorButtons: {
//     flexDirection: 'row',
//     gap: 12,
//     width: '100%',
//   },
//   retryButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   retryButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   cancelButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     borderWidth: 1,
//   },
//   cancelButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   errorText: {
//     fontSize: 16,
//     marginBottom: 12,
//   },
//   retryText: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });






















// // app/(tabs)/subscriptions/pay.jsx
// import { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
// } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import * as WebBrowser from 'expo-web-browser';
// import * as Linking from 'expo-linking';
// import { useTheme } from '../../../contexts/ThemeContext';
// import { useToast } from '../../../contexts/ToastContext';
// import { useVerifySubscriptionPayment } from '../../../hooks/useSubscriptions';
// import Header from '../../../components/common/Header';
// import Card from '../../../components/common/Card';
// import Button from '../../../components/common/Button';

// WebBrowser.maybeCompleteAuthSession();

// export default function SubscriptionPayment() {
//   const { url, reference } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [loading, setLoading] = useState(false);
//   const [verifying, setVerifying] = useState(false);
//   const verifyPayment = useVerifySubscriptionPayment();

//   const handlePayment = async () => {
//     if (!url || !reference) {
//       showToast('Invalid payment information', 'error');
//       router.back();
//       return;
//     }

//     try {
//       setLoading(true);

//       // Open payment URL in browser
//       const result = await WebBrowser.openAuthSessionAsync(url, 'egas://callback');
      
//       console.log('Payment result:', result);

//       if (result.type === 'success') {
//         const callbackUrl = result.url;
        
//         // Check if payment was successful
//         if (callbackUrl.includes('success') || callbackUrl.includes('callback')) {
//           // Verify the payment
//           setVerifying(true);
//           await verifyPayment.mutateAsync(reference);
//           showToast('Subscription created successfully!', 'success');
//           router.replace('/subscriptions');
//         } else if (callbackUrl.includes('cancel') || callbackUrl.includes('cancelled')) {
//           showToast('Payment was cancelled', 'warning');
//           router.back();
//         } else {
//           // Still try to verify
//           setVerifying(true);
//           await verifyPayment.mutateAsync(reference);
//           showToast('Subscription created successfully!', 'success');
//           router.replace('/subscriptions');
//         }
//       } else if (result.type === 'cancel') {
//         showToast('Payment was cancelled', 'warning');
//         router.back();
//       } else {
//         // Manual verification option
//         Alert.alert(
//           'Payment Initiated',
//           'Please complete your payment in the browser. After completion, tap "Verify" to confirm.',
//           [
//             { text: 'Cancel', style: 'cancel', onPress: () => router.back() },
//             { 
//               text: 'Verify', 
//               onPress: async () => {
//                 setVerifying(true);
//                 try {
//                   await verifyPayment.mutateAsync(reference);
//                   showToast('Subscription created successfully!', 'success');
//                   router.replace('/subscriptions');
//                 } catch (error) {
//                   showToast('Payment verification failed', 'error');
//                   router.back();
//                 } finally {
//                   setVerifying(false);
//                 }
//               }
//             }
//           ]
//         );
//       }
//     } catch (error) {
//       console.error('Payment error:', error);
//       showToast('Failed to process payment', 'error');
//       router.back();
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = () => {
//     Alert.alert(
//       'Cancel Payment',
//       'Are you sure you want to cancel this payment?',
//       [
//         { text: 'No', style: 'cancel' },
//         { 
//           text: 'Yes', 
//           style: 'destructive',
//           onPress: () => router.back()
//         },
//       ]
//     );
//   };

//   // Auto-start payment when component mounts
//   useEffect(() => {
//     handlePayment();
//   }, []);

//   if (loading || verifying) {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <Header title="Subscription Payment" showBack={true} onBack={handleCancel} />
//         <View style={styles.loadingContainer}>
//           <Card style={styles.loadingCard}>
//             <ActivityIndicator size="large" color={colors.primary} />
//             <Text style={[styles.loadingTitle, { color: colors.text }]}>
//               {loading ? 'Opening Payment Gateway...' : 'Verifying Payment...'}
//             </Text>
//             <Text style={[styles.loadingMessage, { color: colors.textSecondary }]}>
//               {loading 
//                 ? 'Please wait while we redirect you to complete your payment.' 
//                 : 'Please wait while we confirm your payment.'}
//             </Text>
//             {loading && (
//               <TouchableOpacity onPress={handleCancel} style={styles.cancelLink}>
//                 <Text style={[styles.cancelLinkText, { color: colors.error }]}>
//                   Cancel Payment
//                 </Text>
//               </TouchableOpacity>
//             )}
//           </Card>
//         </View>
//       </View>
//     );
//   }

//   // Fallback UI
//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Subscription Payment" showBack={true} />
//       <View style={styles.content}>
//         <Card style={styles.paymentCard}>
//           <Ionicons name="card-outline" size={64} color={colors.primary} />
//           <Text style={[styles.title, { color: colors.text }]}>
//             Complete Your Payment
//           </Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             Click the button below to complete your subscription payment.
//           </Text>
//           <Button
//             title="Proceed to Payment"
//             onPress={handlePayment}
//             loading={loading}
//             fullWidth
//             size="large"
//           />
//           <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
//             <Text style={[styles.cancelText, { color: colors.error }]}>
//               Cancel
//             </Text>
//           </TouchableOpacity>
//         </Card>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   paymentCard: {
//     width: '100%',
//     padding: 32,
//     alignItems: 'center',
//     gap: 16,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   message: {
//     fontSize: 14,
//     textAlign: 'center',
//     lineHeight: 20,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   loadingCard: {
//     width: '100%',
//     padding: 32,
//     alignItems: 'center',
//     gap: 16,
//   },
//   loadingTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     textAlign: 'center',
//   },
//   loadingMessage: {
//     fontSize: 14,
//     textAlign: 'center',
//     lineHeight: 20,
//   },
//   cancelLink: {
//     marginTop: 8,
//     padding: 8,
//   },
//   cancelLinkText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   cancelButton: {
//     marginTop: 16,
//     padding: 12,
//   },
//   cancelText: {
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });























// app/(tabs)/subscriptions/pay.jsx
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator, StyleSheet, Alert, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useVerifySubscriptionPayment } from '../../../hooks/useSubscriptions';
import { useState, useRef } from 'react';
import Header from '../../../components/common/Header';
import Card from '../../../components/common/Card';

export default function SubscriptionPayment() {
  const { url, reference, subscriptionId, planId, amount, planName } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const verifyPayment = useVerifySubscriptionPayment();
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [webViewError, setWebViewError] = useState(false);
  const webViewRef = useRef(null);

  // Check if URL indicates payment success
  const isPaymentSuccess = (urlString) => {
    const successIndicators = [
      'callback',
      'success',
      'payment-success',
      'payment/verify',
      '/complete',
      'reference=',
      'trxref=',
      'status=success'
    ];
    return successIndicators.some(indicator => urlString.includes(indicator));
  };

  // Check if URL indicates payment cancellation
  const isPaymentCancelled = (urlString) => {
    const cancelIndicators = [
      'cancel',
      'cancelled',
      'payment-cancel',
      'status=cancelled',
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
      const response = await verifyPayment.mutateAsync(reference);
      
      if (response.data?.success || response.success) {
        showToast('Subscription created successfully!', 'success');
        
        const newSubscriptionId = response.data?.subscriptionId || response.subscriptionId || subscriptionId;
        
        // Navigate to callback with payment method info
        if (newSubscriptionId) {
          router.replace({
            pathname: '/subscriptions/callback',
            params: {
              status: 'success',
              subscriptionId: newSubscriptionId,
              amount: amount,
              planName: planName,
              paymentMethod: 'paystack', // Specify payment method
            },
          });
        } else {
          router.replace({
            pathname: '/subscriptions/callback',
            params: {
              status: 'success',
              amount: amount,
              planName: planName,
              paymentMethod: 'paystack', // Specify payment method
            },
          });
        }
      } else {
        throw new Error('Verification failed');
      }
    } catch (error) {
      console.error('Verification error:', error);
    }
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
      showToast('Payment service temporarily unavailable', 'error');
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Payment',
      'Are you sure you want to cancel this payment?',
      [
        { text: 'Continue Payment', style: 'cancel' },
        { 
          text: 'Yes, Cancel', 
          style: 'destructive',
          onPress: () => router.back()
        },
      ]
    );
  };

  if (!url) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Header title="Subscription Payment" showBack={true} />
        <Text style={[styles.errorText, { color: colors.error, marginTop: 20 }]}>
          Invalid payment information
        </Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={[styles.backButtonText, { color: colors.primary }]}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (webViewError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="Payment" showBack={true} />
        <View style={styles.errorContainer}>
          <Card style={styles.errorCard}>
            <Ionicons name="alert-circle-outline" size={64} color={colors.error} />
            <Text style={[styles.errorTitle, { color: colors.text }]}>
              Unable to Load Payment Page
            </Text>
            <Text style={[styles.errorMessage, { color: colors.textSecondary }]}>
              Please check your internet connection and try again.
            </Text>
            <View style={styles.errorButtons}>
              <TouchableOpacity
                onPress={() => {
                  setWebViewError(false);
                  webViewRef.current?.reload();
                }}
                style={[styles.retryButton, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.retryButtonText}>Try Again</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleCancel}
                style={[styles.cancelButton, { borderColor: colors.border }]}
              >
                <Text style={[styles.cancelButtonText, { color: colors.textSecondary }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header 
        title="Complete Payment" 
        showBack={!isVerifying}
        rightComponent={
          !isVerifying && (
            <TouchableOpacity onPress={handleCancel}>
              <Text style={[styles.cancelHeaderText, { color: colors.error }]}>Cancel</Text>
            </TouchableOpacity>
          )
        }
      />
      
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
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
              Loading payment gateway...
            </Text>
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
            <Text style={[styles.verifyingSubtext, { color: colors.textSecondary }]}>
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
  cancelHeaderText: {
    fontSize: 16,
    fontWeight: '500',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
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
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  verifyingSubtext: {
    fontSize: 14,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorCard: {
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  errorButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  retryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
  backButton: {
    marginTop: 16,
    padding: 12,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
});