// // app/(tabs)/wallet/callback.jsx
// import { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useVerifyTopup } from '../../../../hooks/useWallet';
// import { useToast } from '../../../../contexts/ToastContext';
// import Button from '../../../../components/common/Button';

// export default function PaymentCallback() {
//   const { reference, status, amount } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const verifyTopup = useVerifyTopup();
//   const [verificationStatus, setVerificationStatus] = useState('verifying'); // verifying, success, failed
//   const [transactionDetails, setTransactionDetails] = useState(null);

//   useEffect(() => {
//     if (reference) {
//       verifyPayment();
//     } else if (status === 'cancelled') {
//       setVerificationStatus('cancelled');
//     }
//   }, [reference]);

//   const verifyPayment = async () => {
//     try {
//       const response = await verifyTopup.mutateAsync(reference);

//       if (response.data?.success || response.success) {
//         setVerificationStatus('success');
//         setTransactionDetails({
//           amount: response.data?.amount || response.amount || amount,
//           reference: reference,
//           balance: response.data?.walletBalance || response.walletBalance,
//         });
//         showToast('Wallet topped up successfully!', 'success');
//       } else {
//         setVerificationStatus('failed');
//         showToast('Payment verification failed', 'error');
//       }
//     } catch (error) {
//       console.error('Verification error:', error);
//       setVerificationStatus('failed');
//       showToast(error.response?.data?.message || 'Failed to verify payment', 'error');
//     }
//   };

//   const handleGoToWallet = () => {
//     router.replace('/(tabs)/wallet');
//   };

//   const handleRetry = () => {
//     router.back();
//   };

//   if (verificationStatus === 'verifying') {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <ActivityIndicator size="large" color={colors.primary} />
//           <Text style={[styles.title, { color: colors.text, marginTop: 24 }]}>Verifying Payment</Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             Please wait while we confirm your transaction...
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   if (verificationStatus === 'success') {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View style={[styles.iconCircle, { backgroundColor: colors.success + '20' }]}>
//             <Ionicons name="checkmark-circle" size={80} color={colors.success} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>Payment Successful!</Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             Your wallet has been topped up successfully.
//           </Text>

//           <View style={[styles.detailsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
//             <View style={styles.detailRow}>
//               <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Amount</Text>
//               <Text style={[styles.detailValue, { color: colors.text, fontWeight: 'bold' }]}>
//                 ₦{transactionDetails?.amount || amount}
//               </Text>
//             </View>
//             <View style={styles.detailRow}>
//               <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Reference</Text>
//               <Text style={[styles.detailValue, { color: colors.textSecondary, fontSize: 12 }]} numberOfLines={1}>
//                 {reference}
//               </Text>
//             </View>
//             {transactionDetails?.balance && (
//               <View style={styles.detailRow}>
//                 <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>New Balance</Text>
//                 <Text style={[styles.detailValue, { color: colors.success, fontWeight: 'bold' }]}>
//                   ₦{transactionDetails.balance}
//                 </Text>
//               </View>
//             )}
//           </View>

//           <Button title="Go to Wallet" onPress={handleGoToWallet} fullWidth size="large" />
//         </View>
//       </View>
//     );
//   }

//   if (verificationStatus === 'failed') {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View style={[styles.iconCircle, { backgroundColor: colors.error + '20' }]}>
//             <Ionicons name="close-circle" size={80} color={colors.error} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>Payment Failed</Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             We couldn't verify your payment. Please check your transaction history or contact support.
//           </Text>

//           <View style={styles.buttonGroup}>
//             <Button title="Try Again" onPress={handleRetry} variant="outline" style={styles.button} />
//             <Button title="Go to Wallet" onPress={handleGoToWallet} variant="primary" style={styles.button} />
//           </View>
//         </View>
//       </View>
//     );
//   }

//   if (verificationStatus === 'cancelled') {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View style={[styles.iconCircle, { backgroundColor: colors.warning + '20' }]}>
//             <Ionicons name="ban-outline" size={80} color={colors.warning || '#F59E0B'} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>Payment Cancelled</Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             You cancelled the payment process. No charges were made to your account.
//           </Text>

//           <Button title="Try Again" onPress={handleRetry} fullWidth size="large" />
//         </View>
//       </View>
//     );
//   }

//   return null;
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 24,
//   },
//   iconCircle: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 24,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   message: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 24,
//     lineHeight: 20,
//   },
//   detailsCard: {
//     width: '100%',
//     padding: 16,
//     borderRadius: 12,
//     borderWidth: 1,
//     marginBottom: 24,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 8,
//   },
//   detailLabel: {
//     fontSize: 14,
//   },
//   detailValue: {
//     fontSize: 14,
//   },
//   buttonGroup: {
//     flexDirection: 'row',
//     gap: 12,
//     width: '100%',
//   },
//   button: {
//     flex: 1,
//   },
// });

// // app/(tabs)/wallet/callback.jsx
// import { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import Button from '../../../../components/common/Button';
// import { formatCurrency } from '../../../../utils/formatting';

// export default function WalletCallback() {
//   const {
//     reference,
//     type,
//     amount,
//     status: initialStatus,
//     subscriptionId,
//     planName
//   } = useLocalSearchParams();

//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [status, setStatus] = useState(initialStatus || 'processing');
//   const [paymentDetails, setPaymentDetails] = useState(null);

//   useEffect(() => {
//     if (initialStatus === 'success') {
//       // Payment already successful
//       setStatus('success');
//       setPaymentDetails({
//         reference,
//         amount,
//         type,
//         subscriptionId,
//         planName
//       });
//       showToast('Payment completed successfully!', 'success');
//     } else if (reference && !initialStatus) {
//       // Verify payment if needed
//       verifyPayment();
//     }
//   }, [reference]);

//   const verifyPayment = async () => {
//     try {
//       // Optional: Verify payment if not already verified
//       setStatus('processing');
//       // You can add verification API call here if needed

//       // For demo, assume success
//       setTimeout(() => {
//         setStatus('success');
//         setPaymentDetails({
//           reference,
//           amount,
//           type,
//           subscriptionId,
//           planName
//         });
//       }, 1500);
//     } catch (error) {
//       setStatus('failed');
//       showToast('Payment verification failed', 'error');
//     }
//   };

//   const handleGoToWallet = () => {
//     router.replace('/(tabs)/wallet');
//   };

//   const handleGoToSubscription = () => {
//     if (type === 'subscription' && subscriptionId) {
//       router.push(`/subscriptions/${subscriptionId}`);
//     } else {
//       router.push('/subscriptions');
//     }
//   };

//   const handleRetry = () => {
//     router.back();
//   };

//   // Processing/Verifying State
//   if (status === 'processing') {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <ActivityIndicator size="large" color={colors.primary} />
//           <Text style={[styles.title, { color: colors.text, marginTop: 24 }]}>
//             Processing Payment
//           </Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             Please wait while we confirm your transaction...
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   // Success State
//   if (status === 'success') {
//     const isSubscription = type === 'subscription';
//     const displayAmount = paymentDetails?.amount || amount;
//     const displayPlan = paymentDetails?.planName || planName;

//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View style={[styles.iconCircle, { backgroundColor: colors.success + '20' }]}>
//             <Ionicons name="checkmark-circle" size={80} color={colors.success} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>
//             Payment Successful!
//           </Text>

//           <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
//             {isSubscription
//               ? `Your ${displayPlan} subscription has been activated`
//               : 'Your wallet has been topped up successfully'}
//           </Text>

//           <View style={[styles.detailsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
//             <View style={styles.detailRow}>
//               <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Amount</Text>
//               <Text style={[styles.detailValue, { color: colors.text, fontWeight: 'bold' }]}>
//                 {formatCurrency(displayAmount)}
//               </Text>
//             </View>

//             <View style={styles.detailRow}>
//               <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Reference</Text>
//               <Text style={[styles.detailValue, { color: colors.textSecondary, fontSize: 12 }]} numberOfLines={1}>
//                 {reference}
//               </Text>
//             </View>

//             {isSubscription && displayPlan && (
//               <View style={styles.detailRow}>
//                 <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Plan</Text>
//                 <Text style={[styles.detailValue, { color: colors.text }]}>{displayPlan}</Text>
//               </View>
//             )}
//           </View>

//           <View style={styles.buttonGroup}>
//             {isSubscription ? (
//               <>
//                 <Button
//                   title="View Subscription"
//                   onPress={handleGoToSubscription}
//                   variant="primary"
//                   style={styles.button}
//                 />
//                 <Button
//                   title="Go to Wallet"
//                   onPress={handleGoToWallet}
//                   variant="outline"
//                   style={styles.button}
//                 />
//               </>
//             ) : (
//               <Button title="Go to Wallet" onPress={handleGoToWallet} fullWidth size="large" />
//             )}
//           </View>
//         </View>
//       </View>
//     );
//   }

//   // Failed State
//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <View style={styles.content}>
//         <View style={[styles.iconCircle, { backgroundColor: colors.error + '20' }]}>
//           <Ionicons name="close-circle" size={80} color={colors.error} />
//         </View>

//         <Text style={[styles.title, { color: colors.text }]}>Payment Failed</Text>
//         <Text style={[styles.message, { color: colors.textSecondary }]}>
//           We couldn't complete your payment. Please try again or contact support.
//         </Text>

//         <View style={styles.buttonGroup}>
//           <Button title="Try Again" onPress={handleRetry} variant="primary" style={styles.button} />
//           <Button title="Go to Wallet" onPress={handleGoToWallet} variant="outline" style={styles.button} />
//         </View>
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
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 24,
//   },
//   iconCircle: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 24,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 24,
//   },
//   message: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 24,
//     lineHeight: 20,
//   },
//   detailsCard: {
//     width: '100%',
//     padding: 16,
//     borderRadius: 12,
//     borderWidth: 1,
//     marginBottom: 24,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 8,
//   },
//   detailLabel: {
//     fontSize: 14,
//   },
//   detailValue: {
//     fontSize: 14,
//   },
//   buttonGroup: {
//     flexDirection: 'row',
//     gap: 12,
//     width: '100%',
//   },
//   button: {
//     flex: 1,
//   },
// });












// // app/(tabs)/wallet/callback.jsx
// import { useEffect, useState } from "react";
// import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import { useTheme } from "../../../../contexts/ThemeContext";
// import { useToast } from "../../../../contexts/ToastContext";
// import { useVerifyTopup } from "../../../../hooks/useWallet";
// import Button from "../../../../components/common/Button";
// import { formatCurrency } from "../../../../utils/formatting";

// export default function WalletCallback() {
//   const {
//     reference,
//     type,
//     amount,
//     status: initialStatus,
//   } = useLocalSearchParams();

//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const verifyTopup = useVerifyTopup();

//   const [status, setStatus] = useState(initialStatus || "verifying");
//   const [paymentDetails, setPaymentDetails] = useState(null);

//   useEffect(() => {
//     if (initialStatus === "success") {
//       // Payment already successful from redirect
//       setStatus("success");
//       setPaymentDetails({
//         reference,
//         amount,
//         type,
//       });
//       showToast("Payment completed successfully!", "success");
//     } else if (initialStatus === "cancelled") {
//       setStatus("cancelled");
//     } else if (reference && !initialStatus) {
//       // Verify payment with backend
//       verifyPayment();
//     }
//   }, [reference, initialStatus]);

//   const verifyPayment = async () => {
//     try {
//       const response = await verifyTopup.mutateAsync(reference);

//       if (response.data?.success || response.success) {
//         setStatus("success");
//         setPaymentDetails({
//           amount: response.data?.amount || response.amount || amount,
//           reference: reference,
//           balance: response.data?.walletBalance || response.walletBalance,
//         });
//         showToast("Wallet topped up successfully!", "success");
//       } else {
//         setStatus("failed");
//         showToast("Payment verification failed", "error");
//       }
//     } catch (error) {
//       console.error("Verification error:", error);
//       setStatus("failed");
//       showToast(
//         error.response?.data?.message || "Failed to verify payment",
//         "error",
//       );
//     }
//   };

//   const handleGoToWallet = () => {
//     router.replace("/(tabs)/wallet");
//   };

//   const handleRetry = () => {
//     router.back();
//   };

//   // Verifying State
//   if (status === "verifying") {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <ActivityIndicator size="large" color={colors.primary} />
//           <Text style={[styles.title, { color: colors.text, marginTop: 24 }]}>
//             Verifying Payment
//           </Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             Please wait while we confirm your transaction...
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   // Success State
//   if (status === "success") {
//     const displayAmount = paymentDetails?.amount || amount;

//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View
//             style={[
//               styles.iconCircle,
//               { backgroundColor: colors.success + "20" },
//             ]}
//           >
//             <Ionicons
//               name="checkmark-circle"
//               size={80}
//               color={colors.success}
//             />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>
//             Payment Successful!
//           </Text>

//           <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
//             Your wallet has been topped up successfully
//           </Text>

//           <View
//             style={[
//               styles.detailsCard,
//               { backgroundColor: colors.surface, borderColor: colors.border },
//             ]}
//           >
//             <View style={styles.detailRow}>
//               <Text
//                 style={[styles.detailLabel, { color: colors.textSecondary }]}
//               >
//                 Amount
//               </Text>
//               <Text
//                 style={[
//                   styles.detailValue,
//                   { color: colors.text, fontWeight: "bold" },
//                 ]}
//               >
//                 {formatCurrency(displayAmount)}
//               </Text>
//             </View>

//             <View style={styles.detailRow}>
//               <Text
//                 style={[styles.detailLabel, { color: colors.textSecondary }]}
//               >
//                 Reference
//               </Text>
//               <Text
//                 style={[
//                   styles.detailValue,
//                   { color: colors.textSecondary, fontSize: 12 },
//                 ]}
//                 numberOfLines={1}
//               >
//                 {reference}
//               </Text>
//             </View>

//             {paymentDetails?.balance && (
//               <View style={styles.detailRow}>
//                 <Text
//                   style={[styles.detailLabel, { color: colors.textSecondary }]}
//                 >
//                   New Balance
//                 </Text>
//                 <Text
//                   style={[
//                     styles.detailValue,
//                     { color: colors.success, fontWeight: "bold" },
//                   ]}
//                 >
//                   {formatCurrency(paymentDetails.balance)}
//                 </Text>
//               </View>
//             )}
//           </View>

//           <Button
//             title="Go to Wallet"
//             onPress={handleGoToWallet}
//             fullWidth
//             size="large"
//           />
//         </View>
//       </View>
//     );
//   }

//   // Failed State
//   if (status === "failed") {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View
//             style={[
//               styles.iconCircle,
//               { backgroundColor: colors.error + "20" },
//             ]}
//           >
//             <Ionicons name="close-circle" size={80} color={colors.error} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>
//             Payment Failed
//           </Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             We couldn't verify your payment. Please check your transaction
//             history or contact support.
//           </Text>

//           <View style={styles.buttonGroup}>
//             <Button
//               title="Try Again"
//               onPress={handleRetry}
//               variant="outline"
//               style={styles.button}
//             />
//             <Button
//               title="Go to Wallet"
//               onPress={handleGoToWallet}
//               variant="primary"
//               style={styles.button}
//             />
//           </View>
//         </View>
//       </View>
//     );
//   }

//   // Cancelled State
//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <View style={styles.content}>
//         <View
//           style={[
//             styles.iconCircle,
//             { backgroundColor: colors.warning + "20" },
//           ]}
//         >
//           <Ionicons
//             name="ban-outline"
//             size={80}
//             color={colors.warning || "#F59E0B"}
//           />
//         </View>

//         <Text style={[styles.title, { color: colors.text }]}>
//           Payment Cancelled
//         </Text>
//         <Text style={[styles.message, { color: colors.textSecondary }]}>
//           You cancelled the payment process. No charges were made to your
//           account.
//         </Text>

//         <Button
//           title="Try Again"
//           onPress={handleRetry}
//           fullWidth
//           size="large"
//         />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   content: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 24,
//   },
//   iconCircle: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 24,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     marginBottom: 8,
//     textAlign: "center",
//   },
//   subtitle: { fontSize: 14, textAlign: "center", marginBottom: 24 },
//   message: {
//     fontSize: 14,
//     textAlign: "center",
//     marginBottom: 24,
//     lineHeight: 20,
//   },
//   detailsCard: {
//     width: "100%",
//     padding: 16,
//     borderRadius: 12,
//     borderWidth: 1,
//     marginBottom: 24,
//   },
//   detailRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingVertical: 8,
//   },
//   detailLabel: { fontSize: 14 },
//   detailValue: { fontSize: 14 },
//   buttonGroup: { flexDirection: "row", gap: 12, width: "100%" },
//   button: { flex: 1 },
// });





















// app/(tabs)/wallet/callback.jsx
import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../../contexts/ThemeContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useVerifyTopup } from "../../../../hooks/useWallet";
import Button from "../../../../components/common/Button";
import { formatCurrency } from "../../../../utils/formatting";

export default function WalletCallback() {
  const {
    reference,
    amount,
    status: initialStatus,
    type,
  } = useLocalSearchParams();

  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const verifyTopup = useVerifyTopup();

  const [status, setStatus] = useState(initialStatus || "verifying");
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [verificationAttempts, setVerificationAttempts] = useState(0);

  useEffect(() => {
    if (initialStatus === "success") {
      // Payment already confirmed successful
      setStatus("success");
      setPaymentDetails({
        reference,
        amount,
        type,
      });
      showToast("Payment completed successfully!", "success");
    } else if (initialStatus === "cancelled") {
      setStatus("cancelled");
    } else if (reference && !initialStatus && verificationAttempts < 3) {
      // Verify payment with backend
      verifyPayment();
    } else if (verificationAttempts >= 3) {
      setStatus("failed");
    }
  }, [reference, initialStatus, verificationAttempts]);

  const verifyPayment = async () => {
    try {
      const response = await verifyTopup.mutateAsync(reference);

      if (response.data?.success || response.success) {
        setStatus("success");
        setPaymentDetails({
          amount: response.data?.amount || response.amount || amount,
          reference: reference,
          balance: response.data?.walletBalance || response.walletBalance,
        });
        showToast("Wallet topped up successfully!", "success");
      } else {
        setStatus("failed");
        showToast("Payment verification failed", "error");
      }
    } catch (error) {
      console.error("Verification error:", error);
      // Retry if less than 3 attempts
      if (verificationAttempts < 2) {
        setVerificationAttempts(prev => prev + 1);
      } else {
        setStatus("failed");
        showToast(
          error.response?.data?.message || "Failed to verify payment",
          "error"
        );
      }
    }
  };

  const handleGoToWallet = () => {
    router.replace("/(tabs)/wallet");
  };

  const handleRetry = () => {
    router.back();
  };

  const handleContactSupport = () => {
    // Navigate to support screen
    router.push("/(tabs)/support");
  };

  // Verifying State
  if (status === "verifying") {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.title, { color: colors.text, marginTop: 24 }]}>
            Verifying Payment
          </Text>
          <Text style={[styles.message, { color: colors.textSecondary }]}>
            Please wait while we confirm your transaction...
          </Text>
          {verificationAttempts > 0 && (
            <Text style={[styles.retryText, { color: colors.warning }]}>
              Retrying verification... (Attempt {verificationAttempts + 1}/3)
            </Text>
          )}
        </View>
      </View>
    );
  }

  // Success State
  if (status === "success") {
    const displayAmount = paymentDetails?.amount || amount;

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: colors.success + "20" },
            ]}
          >
            <Ionicons
              name="checkmark-circle"
              size={80}
              color={colors.success}
            />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Payment Successful!
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your wallet has been topped up successfully
          </Text>

          <View
            style={[
              styles.detailsCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.detailRow}>
              <Text
                style={[styles.detailLabel, { color: colors.textSecondary }]}
              >
                Amount
              </Text>
              <Text
                style={[
                  styles.detailValue,
                  { color: colors.text, fontWeight: "bold" },
                ]}
              >
                {formatCurrency(displayAmount)}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text
                style={[styles.detailLabel, { color: colors.textSecondary }]}
              >
                Reference
              </Text>
              <Text
                style={[
                  styles.detailValue,
                  { color: colors.textSecondary, fontSize: 12 },
                ]}
                numberOfLines={1}
              >
                {reference}
              </Text>
            </View>

            {paymentDetails?.balance && (
              <View style={styles.detailRow}>
                <Text
                  style={[styles.detailLabel, { color: colors.textSecondary }]}
                >
                  New Balance
                </Text>
                <Text
                  style={[
                    styles.detailValue,
                    { color: colors.success, fontWeight: "bold" },
                  ]}
                >
                  {formatCurrency(paymentDetails.balance)}
                </Text>
              </View>
            )}
          </View>

          <Button
            title="Go to Wallet"
            onPress={handleGoToWallet}
            fullWidth
            size="large"
          />
        </View>
      </View>
    );
  }

  // Failed State
  if (status === "failed") {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: colors.error + "20" },
            ]}
          >
            <Ionicons name="close-circle" size={80} color={colors.error} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Payment Verification Failed
          </Text>
          <Text style={[styles.message, { color: colors.textSecondary }]}>
            We couldn't verify your payment. Please check your transaction
            history or contact support with your reference number.
          </Text>

          <View style={styles.referenceContainer}>
            <Text style={[styles.referenceLabel, { color: colors.textSecondary }]}>
              Reference Number
            </Text>
            <Text style={[styles.referenceValue, { color: colors.text }]}>
              {reference || "N/A"}
            </Text>
          </View>

          <View style={styles.buttonGroup}>
            <Button
              title="Try Again"
              onPress={handleRetry}
              variant="outline"
              style={styles.button}
            />
            <Button
              title="Go to Wallet"
              onPress={handleGoToWallet}
              variant="primary"
              style={styles.button}
            />
          </View>
          
          <TouchableOpacity onPress={handleContactSupport} style={styles.supportLink}>
            <Text style={[styles.supportText, { color: colors.primary }]}>
              Contact Support
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Cancelled State
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: (colors.warning || "#F59E0B") + "20" },
          ]}
        >
          <Ionicons
            name="ban-outline"
            size={80}
            color={colors.warning || "#F59E0B"}
          />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>
          Payment Cancelled
        </Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          You cancelled the payment process. No charges were made to your
          account.
        </Text>

        <Button
          title="Try Again"
          onPress={handleRetry}
          fullWidth
          size="large"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: { fontSize: 14, textAlign: "center", marginBottom: 24 },
  message: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  detailsCard: {
    width: "100%",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  detailLabel: { fontSize: 14 },
  detailValue: { fontSize: 14 },
  buttonGroup: { flexDirection: "row", gap: 12, width: "100%" },
  button: { flex: 1 },
  retryText: {
    fontSize: 12,
    marginTop: 12,
  },
  referenceContainer: {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },
  referenceLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  referenceValue: {
    fontSize: 14,
    fontWeight: "500",
  },
  supportLink: {
    marginTop: 16,
    paddingVertical: 8,
  },
  supportText: {
    fontSize: 14,
    fontWeight: "500",
  },
});