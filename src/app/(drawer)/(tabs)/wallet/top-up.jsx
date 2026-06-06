// // app/(tabs)/wallet/top-up.jsx
// import { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useTopupWallet } from '../../../../hooks/useWallet';
// import Card from '../../../../components/common/Card';
// import Input from '../../../../components/common/Input';
// import Button from '../../../../components/common/Button';
// import { formatCurrency } from '../../../../utils/formatting';
// import Header from '../../../../components/common/Header';

// const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000];

// export default function TopUp() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [amount, setAmount] = useState('');
//   const topup = useTopupWallet();

//   const handleTopUp = () => {
//     const amt = Number(amount);
//     if (!amount || isNaN(amt) || amt <= 0) {
//       showToast('Please enter a valid amount', 'error');
//       return;
//     }
//     if (amt < 100) {
//       showToast('Minimum top-up amount is ₦100', 'error');
//       return;
//     }

//     topup.mutate(amt, {
//       onSuccess: (res) => {
//         router.push({
//           pathname: '/(tabs)/wallet/pay',
//           params: {
//             url: res.data.authorization_url,
//             reference: res.data.reference,
//           },
//         });
//       },
//       onError: (err) => {
//         showToast(err.response?.data?.message || 'Failed to initiate top-up', 'error');
//       },
//     });
//   };

//   return (
//     <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Wallet Top up" showBack={true} />
//       <View style={styles.content}>
//         <Card style={styles.amountCard}>
//           <Input
//             label="Amount (₦)"
//             value={amount}
//             onChangeText={setAmount}
//             keyboardType="numeric"
//             placeholder="Enter amount"
//             leftIcon="wallet-outline"
//           />

//           <Text style={[styles.quickAmountsLabel, { color: colors.textSecondary }]}>
//             Quick Amounts
//           </Text>

//           <View style={styles.quickAmountsGrid}>
//             {QUICK_AMOUNTS.map(amt => (
//               <TouchableOpacity
//                 key={amt}
//                 onPress={() => setAmount(amt.toString())}
//                 style={[
//                   styles.quickAmountButton,
//                   {
//                     borderColor: amount === amt.toString() ? colors.primary : colors.border,
//                     backgroundColor: amount === amt.toString() ? colors.primary + '10' : colors.surface,
//                   },
//                 ]}
//               >
//                 <Text style={[
//                   styles.quickAmountText,
//                   { color: amount === amt.toString() ? colors.primary : colors.text }
//                 ]}>
//                   {formatCurrency(amt)}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </Card>

//         <Button
//           title="Proceed to Payment"
//           onPress={handleTopUp}
//           loading={topup.isPending}
//           fullWidth
//           icon="arrow-forward-outline"
//           iconPosition="right"
//         />
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     padding: 16,
//     paddingBottom: 40,
//   },
//   amountCard: {
//     marginBottom: 24,
//   },
//   quickAmountsLabel: {
//     fontSize: 14,
//     marginTop: 16,
//     marginBottom: 12,
//   },
//   quickAmountsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 10,
//   },
//   quickAmountButton: {
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     borderWidth: 1,
//     borderRadius: 8,
//   },
//   quickAmountText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
// });

// // app/(tabs)/wallet/top-up.jsx
// import { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   Alert,
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useTopupWallet } from '../../../../hooks/useWallet';
// import Card from '../../../../components/common/Card';
// import Input from '../../../../components/common/Input';
// import Button from '../../../../components/common/Button';
// import Header from '../../../../components/common/Header';
// import { formatCurrency } from '../../../../utils/formatting';

// const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000];

// export default function TopUp() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [amount, setAmount] = useState('');
//   const topup = useTopupWallet();

//   const handleTopUp = () => {
//     const amt = Number(amount);

//     if (!amount || isNaN(amt) || amt <= 0) {
//       showToast('Please enter a valid amount', 'error');
//       return;
//     }

//     if (amt < 100) {
//       showToast('Minimum top-up amount is ₦100', 'error');
//       return;
//     }

//     if (amt > 1000000) {
//       Alert.alert(
//         'Large Amount',
//         'You are about to top up a large amount. Please confirm.',
//         [
//           { text: 'Cancel', style: 'cancel' },
//           { text: 'Proceed', onPress: () => initiateTopup(amt) }
//         ]
//       );
//       return;
//     }

//     initiateTopup(amt);
//   };

//   const initiateTopup = (amt) => {
//     topup.mutate(amt, {
//       onSuccess: (response) => {
//         // Handle response from backend
//         const authUrl = response.data?.authorization_url || response.authorization_url;
//         const ref = response.data?.reference || response.reference;

//         if (authUrl && ref) {
//           // Navigate to payment webview
//           router.push({
//             pathname: '/(tabs)/wallet/pay',
//             params: {
//               url: authUrl,
//               reference: ref,
//               amount: amt.toString(),
//             },
//           });
//         } else {
//           showToast('Invalid payment response from server', 'error');
//         }
//       },
//       onError: (error) => {
//         const message = error.response?.data?.message || 'Failed to initiate top-up. Please try again.';
//         showToast(message, 'error');
//       },
//     });
//   };

//   const handleQuickAmount = (amt) => {
//     setAmount(amt.toString());
//   };

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
//         <Header title="Wallet Top Up" showBack={true} />

//         <View style={styles.content}>
//           <Card style={styles.amountCard}>
//             <Input
//               label="Amount (₦)"
//               value={amount}
//               onChangeText={setAmount}
//               keyboardType="numeric"
//               placeholder="Enter amount"
//               leftIcon="wallet-outline"
//               returnKeyType="done"
//             />

//             <Text style={[styles.quickAmountsLabel, { color: colors.textSecondary }]}>
//               Quick Amounts
//             </Text>

//             <View style={styles.quickAmountsGrid}>
//               {QUICK_AMOUNTS.map(amt => (
//                 <TouchableOpacity
//                   key={amt}
//                   onPress={() => handleQuickAmount(amt)}
//                   style={[
//                     styles.quickAmountButton,
//                     {
//                       borderColor: amount === amt.toString() ? colors.primary : colors.border,
//                       backgroundColor: amount === amt.toString() ? colors.primary + '10' : colors.surface,
//                     },
//                   ]}
//                 >
//                   <Text style={[styles.quickAmountText, { color: amount === amt.toString() ? colors.primary : colors.text }]}>
//                     {formatCurrency(amt)}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </Card>

//           <View style={[styles.infoCard, { backgroundColor: colors.background + '80' }]}>
//             <Ionicons name="information-circle-outline" size={20} color={colors.textSecondary} />
//             <Text style={[styles.infoText, { color: colors.textSecondary }]}>
//               You will be redirected to Paystack to complete your payment securely
//             </Text>
//           </View>

//           <Button
//             title={topup.isPending ? "Processing..." : "Proceed to Payment"}
//             onPress={handleTopUp}
//             disabled={topup.isPending}
//             fullWidth
//             size="large"
//           />
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   content: { padding: 16, paddingBottom: 40 },
//   amountCard: { marginBottom: 20, padding: 20 },
//   quickAmountsLabel: { fontSize: 14, marginTop: 20, marginBottom: 12 },
//   quickAmountsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
//   quickAmountButton: { paddingHorizontal: 16, paddingVertical: 10, borderWidth: 1, borderRadius: 8, minWidth: 80, alignItems: 'center' },
//   quickAmountText: { fontSize: 14, fontWeight: '500' },
//   infoCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 8, marginBottom: 24, gap: 8 },
//   infoText: { fontSize: 12, flex: 1 },
// });






// // app/(tabs)/wallet/top-up.jsx
// import { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   Alert,
// } from "react-native";
// import { useRouter } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import * as WebBrowser from "expo-web-browser";
// import { useTheme } from "../../../../contexts/ThemeContext";
// import { useToast } from "../../../../contexts/ToastContext";
// import { useTopupWallet } from "../../../../hooks/useWallet";
// import Card from "../../../../components/common/Card";
// import Input from "../../../../components/common/Input";
// import Button from "../../../../components/common/Button";
// import Header from "../../../../components/common/Header";
// import { formatCurrency } from "../../../../utils/formatting";

// const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000];

// export default function TopUp() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [amount, setAmount] = useState("");
//   const topup = useTopupWallet();

//   const handleTopUp = () => {
//     const amt = Number(amount);

//     if (!amount || isNaN(amt) || amt <= 0) {
//       showToast("Please enter a valid amount", "error");
//       return;
//     }

//     if (amt < 100) {
//       showToast("Minimum top-up amount is ₦100", "error");
//       return;
//     }

//     if (amt > 1000000) {
//       Alert.alert(
//         "Large Amount",
//         "You are about to top up a large amount. Please confirm.",
//         [
//           { text: "Cancel", style: "cancel" },
//           { text: "Proceed", onPress: () => initiateTopup(amt) },
//         ],
//       );
//       return;
//     }

//     initiateTopup(amt);
//   };

//   const initiateTopup = async (amt) => {
//     try {
//       // console.log('Initiating topup for amount:', amt);

//       const response = await topup.mutateAsync(amt);
//       // console.log('Topup response received:', JSON.stringify(response, null, 2));

//       // Handle different response structures
//       let authUrl, ref;

//       // Try different response structures
//       if (response.data) {
//         authUrl =
//           response.data.authorization_url || response.data.authorizationUrl;
//         ref = response.data.reference;
//       } else {
//         authUrl = response.authorization_url || response.authorizationUrl;
//         ref = response.reference;
//       }

//       // console.log('Extracted authUrl:', authUrl);
//       // console.log('Extracted reference:', ref);

//       if (authUrl && ref) {
//         // Open payment URL in browser
//         const result = await WebBrowser.openAuthSessionAsync(
//           authUrl,
//           "egas://callback",
//         );

//         // console.log('WebBrowser result:', result);

//         if (result.type === "success") {
//           const url = result.url;
//           // console.log('Callback URL:', url);

//           // Check if payment was successful
//           if (url.includes("success") || url.includes("callback")) {
//             router.replace({
//               pathname: "/(tabs)/wallet/callback",
//               params: {
//                 reference: ref,
//                 amount: amt.toString(),
//                 status: "success",
//                 type: "wallet",
//               },
//             });
//           } else if (url.includes("cancel") || url.includes("cancelled")) {
//             router.replace({
//               pathname: "/(tabs)/wallet/callback",
//               params: { status: "cancelled" },
//             });
//           } else {
//             // Verify payment status
//             router.replace({
//               pathname: "/(tabs)/wallet/callback",
//               params: { reference: ref, amount: amt.toString() },
//             });
//           }
//         } else if (result.type === "cancel") {
//           router.replace({
//             pathname: "/(tabs)/wallet/callback",
//             params: { status: "cancelled" },
//           });
//         } else if (result.type === "dismiss") {
//           router.replace({
//             pathname: "/(tabs)/wallet/callback",
//             params: { status: "cancelled" },
//           });
//         }
//       } else {
//         // console.error('Invalid response structure:', response);
//         showToast("Invalid payment response from server", "error");
//       }
//     } catch (error) {
//       // console.error('Topup error:', error);
//       // console.error('Error response:', error.response?.data);
//       // console.error('Error status:', error.response?.status);

//       // Provide more specific error messages
//       let errorMessage = "Failed to initiate top-up. Please try again.";

//       if (error.response?.data?.message) {
//         errorMessage = error.response.data.message;
//       } else if (error.response?.data?.error) {
//         errorMessage = error.response.data.error;
//       } else if (error.message) {
//         errorMessage = error.message;
//       }

//       showToast(errorMessage, "error");
//     }
//   };

//   const handleQuickAmount = (amt) => {
//     setAmount(amt.toString());
//   };

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//     >
//       <ScrollView
//         style={[styles.container, { backgroundColor: colors.background }]}
//       >
//         <Header title="Wallet Top Up" showBack={true} />

//         <View style={styles.content}>
//           <Card style={styles.amountCard}>
//             <Input
//               label="Amount (₦)"
//               value={amount}
//               onChangeText={setAmount}
//               keyboardType="numeric"
//               placeholder="Enter amount"
//               leftIcon="wallet-outline"
//               returnKeyType="done"
//             />

//             <Text
//               style={[
//                 styles.quickAmountsLabel,
//                 { color: colors.textSecondary },
//               ]}
//             >
//               Quick Amounts
//             </Text>

//             <View style={styles.quickAmountsGrid}>
//               {QUICK_AMOUNTS.map((amt) => (
//                 <TouchableOpacity
//                   key={amt}
//                   onPress={() => handleQuickAmount(amt)}
//                   style={[
//                     styles.quickAmountButton,
//                     {
//                       borderColor:
//                         amount === amt.toString()
//                           ? colors.primary
//                           : colors.border,
//                       backgroundColor:
//                         amount === amt.toString()
//                           ? colors.primary + "10"
//                           : colors.surface,
//                     },
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       styles.quickAmountText,
//                       {
//                         color:
//                           amount === amt.toString()
//                             ? colors.primary
//                             : colors.text,
//                       },
//                     ]}
//                   >
//                     {formatCurrency(amt)}
//                   </Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           </Card>

//           <View
//             style={[
//               styles.infoCard,
//               { backgroundColor: colors.background + "80" },
//             ]}
//           >
//             <Ionicons
//               name="information-circle-outline"
//               size={20}
//               color={colors.textSecondary}
//             />
//             <Text style={[styles.infoText, { color: colors.textSecondary }]}>
//               You will be redirected to Paystack to complete your payment
//               securely
//             </Text>
//           </View>

//           <Button
//             title={topup.isPending ? "Processing..." : "Proceed to Payment"}
//             onPress={handleTopUp}
//             disabled={topup.isPending}
//             loading={topup.isPending}
//             fullWidth
//             size="large"
//           />
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   content: { padding: 16, paddingBottom: 40 },
//   amountCard: { marginBottom: 20, padding: 20 },
//   quickAmountsLabel: { fontSize: 14, marginTop: 20, marginBottom: 12 },
//   quickAmountsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
//   quickAmountButton: {
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     borderWidth: 1,
//     borderRadius: 8,
//     minWidth: 80,
//     alignItems: "center",
//   },
//   quickAmountText: { fontSize: 14, fontWeight: "500" },
//   infoCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 24,
//     gap: 8,
//   },
//   infoText: { fontSize: 12, flex: 1 },
// });





















// app/(tabs)/wallet/top-up.jsx
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../../contexts/ThemeContext";
import { useToast } from "../../../../contexts/ToastContext";
import { useTopupWallet } from "../../../../hooks/useWallet";
import Card from "../../../../components/common/Card";
import Input from "../../../../components/common/Input";
import Button from "../../../../components/common/Button";
import Header from "../../../../components/common/Header";
import { formatCurrency } from "../../../../utils/formatting";

const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000];

export default function TopUp() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [amount, setAmount] = useState("");
  const topup = useTopupWallet();

  const handleTopUp = () => {
    const amt = Number(amount);

    if (!amount || isNaN(amt) || amt <= 0) {
      showToast("Please enter a valid amount", "error");
      return;
    }

    if (amt < 100) {
      showToast("Minimum top-up amount is ₦100", "error");
      return;
    }

    if (amt > 1000000) {
      Alert.alert(
        "Large Amount",
        "You are about to top up a large amount. Please confirm.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Proceed", onPress: () => initiateTopup(amt) },
        ]
      );
      return;
    }

    initiateTopup(amt);
  };

  const initiateTopup = async (amt) => {
    try {
      const response = await topup.mutateAsync(amt);
      
      // Extract payment details from response
      let authUrl, reference;
      
      if (response.data) {
        authUrl = response.data.authorization_url || response.data.authorizationUrl;
        reference = response.data.reference;
      } else {
        authUrl = response.authorization_url || response.authorizationUrl;
        reference = response.reference;
      }

      if (authUrl && reference) {
        // Navigate to WebView payment screen
        router.push({
          pathname: "/(tabs)/wallet/pay",
          params: {
            url: authUrl,
            reference: reference,
            amount: amt.toString(),
          },
        });
      } else {
        showToast("Invalid payment response from server", "error");
      }
    } catch (error) {
      let errorMessage = "Failed to initiate top-up. Please try again.";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      showToast(errorMessage, "error");
    }
  };

  const handleQuickAmount = (amt) => {
    setAmount(amt.toString());
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <Header title="Wallet Top Up" showBack={true} />

        <View style={styles.content}>
          <Card style={styles.amountCard}>
            <Input
              label="Amount (₦)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="Enter amount"
              leftIcon="wallet-outline"
              returnKeyType="done"
            />

            <Text
              style={[
                styles.quickAmountsLabel,
                { color: colors.textSecondary },
              ]}
            >
              Quick Amounts
            </Text>

            <View style={styles.quickAmountsGrid}>
              {QUICK_AMOUNTS.map((amt) => (
                <TouchableOpacity
                  key={amt}
                  onPress={() => handleQuickAmount(amt)}
                  style={[
                    styles.quickAmountButton,
                    {
                      borderColor:
                        amount === amt.toString()
                          ? colors.primary
                          : colors.border,
                      backgroundColor:
                        amount === amt.toString()
                          ? colors.primary + "10"
                          : colors.surface,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.quickAmountText,
                      {
                        color:
                          amount === amt.toString()
                            ? colors.primary
                            : colors.text,
                      },
                    ]}
                  >
                    {formatCurrency(amt)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>

          <View
            style={[
              styles.infoCard,
              { backgroundColor: colors.background + "80" },
            ]}
          >
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={colors.textSecondary}
            />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              You will be redirected to Paystack to complete your payment
              securely
            </Text>
          </View>

          <Button
            title={topup.isPending ? "Processing..." : "Proceed to Payment"}
            onPress={handleTopUp}
            disabled={topup.isPending}
            loading={topup.isPending}
            fullWidth
            size="large"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  amountCard: { marginBottom: 20, padding: 20 },
  quickAmountsLabel: { fontSize: 14, marginTop: 20, marginBottom: 12 },
  quickAmountsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickAmountButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 80,
    alignItems: "center",
  },
  quickAmountText: { fontSize: 14, fontWeight: "500" },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
    gap: 8,
  },
  infoText: { fontSize: 12, flex: 1 },
});