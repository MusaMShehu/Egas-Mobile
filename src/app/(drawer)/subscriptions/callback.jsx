// // app/(tabs)/subscriptions/payment-success.jsx
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { useRouter, useLocalSearchParams } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../contexts/ThemeContext';
// import Button from '../../../components/common/Button';
// import Card from '../../../components/common/Card';

// export default function PaymentSuccessScreen() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { subscriptionId, amount } = useLocalSearchParams();

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <View style={styles.content}>
//         <Card style={styles.successCard}>
//           <View style={[styles.iconContainer, { backgroundColor: colors.success + '15' }]}>
//             <Ionicons name="checkmark-circle" size={80} color={colors.success} />
//           </View>
          
//           <Text style={[styles.title, { color: colors.text }]}>
//             Payment Successful!
//           </Text>
          
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             Your subscription has been created successfully.
//           </Text>
          
//           {amount && (
//             <View style={styles.amountContainer}>
//               <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>
//                 Amount Paid
//               </Text>
//               <Text style={[styles.amount, { color: colors.primary }]}>
//                 ₦{parseInt(amount).toLocaleString()}
//               </Text>
//             </View>
//           )}
          
//           <View style={styles.buttonContainer}>
//             <Button
//               title="View Subscription"
//               onPress={() => {
//                 if (subscriptionId) {
//                   router.replace(`/subscriptions/${subscriptionId}`);
//                 } else {
//                   router.replace('/subscriptions');
//                 }
//               }}
//               icon="eye-outline"
//               fullWidth
//               style={styles.button}
//             />
            
//             <TouchableOpacity
//               onPress={() => router.replace('/subscriptions')}
//               style={styles.backLink}
//             >
//               <Text style={[styles.backLinkText, { color: colors.primary }]}>
//                 Back to Subscriptions
//               </Text>
//             </TouchableOpacity>
//           </View>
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
//     padding: 20,
//   },
//   successCard: {
//     padding: 32,
//     alignItems: 'center',
//   },
//   iconContainer: {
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
//     fontSize: 16,
//     textAlign: 'center',
//     marginBottom: 24,
//     lineHeight: 22,
//   },
//   amountContainer: {
//     alignItems: 'center',
//     marginBottom: 32,
//   },
//   amountLabel: {
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   amount: {
//     fontSize: 32,
//     fontWeight: 'bold',
//   },
//   buttonContainer: {
//     width: '100%',
//   },
//   button: {
//     marginBottom: 16,
//   },
//   backLink: {
//     alignItems: 'center',
//   },
//   backLinkText: {
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });


























// // app/(tabs)/subscriptions/callback.jsx
// import { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { useRouter, useLocalSearchParams } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../contexts/ThemeContext';
// import { useToast } from '../../../contexts/ToastContext';
// import Button from '../../../components/common/Button';
// import Card from '../../../components/common/Card';
// import { formatCurrency } from '../../../utils/formatting';

// export default function SubscriptionCallback() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const { status, subscriptionId, amount, planName, reference } = useLocalSearchParams();
  
//   const [countdown, setCountdown] = useState(5);

  
//   useEffect(() => {
//   if (status !== 'success') return;

//   showToast('Subscription created successfully!', 'success');

//   const redirectTimer = setTimeout(() => {
//     handleViewSubscription();
//   }, 5000);

//   const countdownTimer = setInterval(() => {
//     setCountdown((prev) => Math.max(prev - 1, 0));
//   }, 1000);

//   return () => {
//     clearTimeout(redirectTimer);
//     clearInterval(countdownTimer);
//   };
// }, [status]);

//   const handleViewSubscription = () => {
//     // if (subscriptionId) {
//     //   router.replace(`/subscriptions/${subscriptionId}`);
//     // } else {
//       router.replace('/subscriptions');
//     // }
//   };

//   const handleGoToSubscriptions = () => {
//     router.replace('/subscriptions');
//   };

//   const handleRetry = () => {
//     router.back();
//   };

//   // Success State
//   if (status === 'success') {
//     const displayAmount = amount ? parseFloat(amount) : null;
//     const displayPlanName = planName || 'your subscription';

//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View style={[styles.iconCircle, { backgroundColor: colors.success + '20' }]}>
//             <Ionicons name="checkmark-circle" size={80} color={colors.success} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>
//             Subscription Active!
//           </Text>

//           <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
//             Your {displayPlanName} subscription has been successfully activated.
//           </Text>

//           {displayAmount && (
//             <View style={[styles.detailsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
//               <View style={styles.detailRow}>
//                 <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
//                   Amount Paid
//                 </Text>
//                 <Text style={[styles.detailValue, { color: colors.success, fontWeight: 'bold' }]}>
//                   {formatCurrency(displayAmount)}
//                 </Text>
//               </View>
              
//               {reference && (
//                 <View style={styles.detailRow}>
//                   <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
//                     Reference
//                   </Text>
//                   <Text style={[styles.detailValue, { color: colors.textSecondary, fontSize: 12 }]} numberOfLines={1}>
//                     {reference}
//                   </Text>
//                 </View>
//               )}
//             </View>
//           )}

//           <View style={styles.buttonGroup}>
//             <Button
//               title="View Subscription"
//               onPress={handleViewSubscription}
//               variant="primary"
//               style={styles.button}
//             />
//             <Button
//               title="Go to Home"
//               onPress={() => router.replace('/(tabs)')}
//               variant="outline"
//               style={styles.button}
//             />
//           </View>
          
//           <Text style={[styles.autoRedirectText, { color: colors.textSecondary }]}>
//             Redirecting to subscription in {countdown}s...
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   // Cancelled State
//   if (status === 'cancelled') {
//     return (
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.content}>
//           <View style={[styles.iconCircle, { backgroundColor: (colors.warning || '#F59E0B') + '20' }]}>
//             <Ionicons name="ban-outline" size={80} color={colors.warning || '#F59E0B'} />
//           </View>

//           <Text style={[styles.title, { color: colors.text }]}>
//             Payment Cancelled
//           </Text>
//           <Text style={[styles.message, { color: colors.textSecondary }]}>
//             You cancelled the payment process. No charges were made to your account.
//           </Text>

//           <Button
//             title="Try Again"
//             onPress={handleRetry}
//             fullWidth
//             size="large"
//           />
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

//         <Text style={[styles.title, { color: colors.text }]}>
//           Payment Failed
//         </Text>
//         <Text style={[styles.message, { color: colors.textSecondary }]}>
//           We couldn't complete your payment. Please try again or contact support.
//         </Text>

//         <View style={styles.buttonGroup}>
//           <Button
//             title="Try Again"
//             onPress={handleRetry}
//             variant="primary"
//             style={styles.button}
//           />
//           <Button
//             title="Browse Plans"
//             onPress={() => router.replace('/subscriptions/plans')}
//             variant="outline"
//             style={styles.button}
//           />
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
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
//   detailLabel: { fontSize: 14 },
//   detailValue: { fontSize: 14 },
//   buttonGroup: {
//     flexDirection: 'row',
//     gap: 12,
//     width: '100%',
//     marginBottom: 16,
//   },
//   button: { flex: 1 },
//   autoRedirectText: {
//     fontSize: 12,
//     marginTop: 8,
//   },
// });













// app/(tabs)/subscriptions/callback.jsx
import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import { formatCurrency } from '../../../utils/formatting';

export default function SubscriptionCallback() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { 
    status, 
    subscriptionId, 
    amount, 
    planName, 
    reference,
    paymentMethod  // New: 'wallet' or 'paystack'
  } = useLocalSearchParams();
  
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (status !== 'success') return;

    // Show success toast based on payment method
    if (paymentMethod === 'wallet') {
      showToast('Payment successful! Amount deducted from wallet.', 'success');
    } else {
      showToast('Subscription created successfully!', 'success');
    }

    const redirectTimer = setTimeout(() => {
      handleViewSubscription();
    }, 5000);

    const countdownTimer = setInterval(() => {
      setCountdown((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => {
      clearTimeout(redirectTimer);
      clearInterval(countdownTimer);
    };
  }, [status]);

  const handleViewSubscription = () => {
    // if (subscriptionId) {
    //   router.replace(`/subscriptions/${subscriptionId}`);
    // } else {
      router.replace('/subscriptions');
    // }
  };

  const handleGoToSubscriptions = () => {
    router.replace('/subscriptions');
  };

  const handleRetry = () => {
    router.back();
  };

  // Success State - Wallet Payment
  if (status === 'success' && paymentMethod === 'wallet') {
    const displayAmount = amount ? parseFloat(amount) : null;
    const displayPlanName = planName || 'your subscription';

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primary + '20' }]}>
            <Ionicons name="wallet-outline" size={80} color={colors.primary} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Payment Successful!
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your {displayPlanName} subscription has been activated.
          </Text>

          {displayAmount && (
            <View style={[styles.detailsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                  Amount Paid
                </Text>
                <Text style={[styles.detailValue, { color: colors.success, fontWeight: 'bold' }]}>
                  {formatCurrency(displayAmount)}
                </Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                  Payment Method
                </Text>
                <View style={styles.paymentMethodBadge}>
                  <Ionicons name="wallet-outline" size={14} color={colors.primary} />
                  <Text style={[styles.paymentMethodText, { color: colors.primary }]}>
                    Wallet Balance
                  </Text>
                </View>
              </View>
            </View>
          )}

          <View style={styles.buttonGroup}>
            <Button
              title="View Subscription"
              onPress={handleViewSubscription}
              variant="primary"
              style={styles.button}
            />
            <Button
              title="Go to Home"
              onPress={() => router.replace('/(tabs)')}
              variant="outline"
              style={styles.button}
            />
          </View>
          
          <Text style={[styles.autoRedirectText, { color: colors.textSecondary }]}>
            Redirecting to subscription in {countdown}s...
          </Text>
        </View>
      </View>
    );
  }

  // Success State - Paystack Payment
  if (status === 'success' && (!paymentMethod || paymentMethod === 'paystack')) {
    const displayAmount = amount ? parseFloat(amount) : null;
    const displayPlanName = planName || 'your subscription';

    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View style={[styles.iconCircle, { backgroundColor: colors.success + '20' }]}>
            <Ionicons name="checkmark-circle" size={80} color={colors.success} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Subscription Active!
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your {displayPlanName} subscription has been successfully activated.
          </Text>

          {displayAmount && (
            <View style={[styles.detailsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                  Amount Paid
                </Text>
                <Text style={[styles.detailValue, { color: colors.success, fontWeight: 'bold' }]}>
                  {formatCurrency(displayAmount)}
                </Text>
              </View>
              
              {reference && (
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                    Reference
                  </Text>
                  <Text style={[styles.detailValue, { color: colors.textSecondary, fontSize: 12 }]} numberOfLines={1}>
                    {reference}
                  </Text>
                </View>
              )}

              <View style={styles.detailRow}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
                  Payment Method
                </Text>
                <View style={styles.paymentMethodBadge}>
                  <Ionicons name="card-outline" size={14} color={colors.primary} />
                  <Text style={[styles.paymentMethodText, { color: colors.primary }]}>
                    Paystack
                  </Text>
                </View>
              </View>
            </View>
          )}

          <View style={styles.buttonGroup}>
            <Button
              title="View Subscription"
              onPress={handleViewSubscription}
              variant="primary"
              style={styles.button}
            />
            <Button
              title="Go to Home"
              onPress={() => router.replace('/(tabs)')}
              variant="outline"
              style={styles.button}
            />
          </View>
          
          <Text style={[styles.autoRedirectText, { color: colors.textSecondary }]}>
            Redirecting to subscription in {countdown}s...
          </Text>
        </View>
      </View>
    );
  }

  // Cancelled State
  if (status === 'cancelled') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View style={[styles.iconCircle, { backgroundColor: (colors.warning || '#F59E0B') + '20' }]}>
            <Ionicons name="ban-outline" size={80} color={colors.warning || '#F59E0B'} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Payment Cancelled
          </Text>
          <Text style={[styles.message, { color: colors.textSecondary }]}>
            You cancelled the payment process. No charges were made to your account.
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

  // Failed State
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: colors.error + '20' }]}>
          <Ionicons name="close-circle" size={80} color={colors.error} />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>
          Payment Failed
        </Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          We couldn't complete your payment. Please try again or contact support.
        </Text>

        <View style={styles.buttonGroup}>
          <Button
            title="Try Again"
            onPress={handleRetry}
            variant="primary"
            style={styles.button}
          />
          <Button
            title="Browse Plans"
            onPress={() => router.replace('/subscriptions/plans')}
            variant="outline"
            style={styles.button}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  detailsCard: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  detailLabel: { fontSize: 14 },
  detailValue: { fontSize: 14 },
  paymentMethodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paymentMethodText: {
    fontSize: 12,
    fontWeight: '500',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 16,
  },
  button: { flex: 1 },
  autoRedirectText: {
    fontSize: 12,
    marginTop: 8,
  },
});