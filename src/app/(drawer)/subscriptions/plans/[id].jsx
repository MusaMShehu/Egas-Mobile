// import { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   TextInput,
// } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useSubscriptionPlan } from '../../../../hooks/useSubscriptionPlans';
// import { useCreateSubscription } from '../../../../hooks/useSubscriptions';
// import Card from '../../../../components/common/Card';
// import LoadingIndicator from '../../../../components/common/LoadingIndicator';
// import Button from '../../../../components/common/Button';
// import { formatCurrency } from '../../../../utils/formatting';
// import Header from '../../../../components/common/Header';

// const FREQUENCIES = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly'];
// const PRESET_SIZES = ['3kg', '6kg', '12.5kg', '25kg', '50kg'];
// const ONE_TIME_SIZES = ['5kg', '6kg', '12kg', '25kg', '50kg'];
// const EMERGENCY_SIZES = ['6kg', '12kg', '25kg', '50kg'];
// const SUBSCRIPTION_PERIODS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// // Price calculation function matching backend logic
// const calculatePriceFrontend = (plan, size, frequency, subscriptionPeriod = 1) => {
//   if (!plan) return { basePrice: 0, totalPrice: 0, deliveryCount: 0, pricePerKg: 0 };

//   // Extract numeric size value
//   const sizeKg = parseInt(String(size).replace('kg', ''), 10) || parseInt(size, 10);
  
//   // Get price per kg (base price + any additional fees)
//   const pricePerKg = (plan.pricePerKg || 1500) + (plan.additionalFeePerKg || 0);
  
//   // Calculate base price per delivery
//   const basePrice = sizeKg * pricePerKg;
  
//   // Calculate number of deliveries based on frequency and period
//   let deliveriesPerMonth = 0;
  
//   switch (frequency) {
//     case 'Daily':
//       deliveriesPerMonth = 30;
//       break;
//     case 'Weekly':
//       deliveriesPerMonth = 4;
//       break;
//     case 'Bi-weekly':
//       deliveriesPerMonth = 2;
//       break;
//     case 'Monthly':
//       deliveriesPerMonth = 1;
//       break;
//     case 'One-Time':
//     case 'Emergency':
//       deliveriesPerMonth = 1;
//       break;
//     default:
//       deliveriesPerMonth = 1;
//   }
  
//   let totalDeliveries = 0;
  
//   if (frequency === 'One-Time' || frequency === 'Emergency') {
//     totalDeliveries = 1;
//   } else {
//     if (subscriptionPeriod === 1) {
//       totalDeliveries = deliveriesPerMonth + 1;
//     } else {
//       totalDeliveries = (deliveriesPerMonth + 1) + (deliveriesPerMonth * (subscriptionPeriod - 1));
//     }
//   }
  
//   const totalPrice = basePrice * totalDeliveries;
  
//   return {
//     basePrice,
//     totalPrice,
//     deliveryCount: totalDeliveries,
//     deliveriesPerMonth,
//     pricePerKg,
//     sizeKg,
//   };
// };

// // Custom Select Dropdown Component
// const SelectDropdown = ({ 
//   label, 
//   value, 
//   options, 
//   onSelect, 
//   placeholder = 'Select an option',
//   disabled = false,
//   colors 
// }) => {
//   const [modalVisible, setModalVisible] = useState(false);

//   const getDisplayValue = () => {
//     if (!value) return placeholder;
//     if (typeof value === 'number') return `${value} month${value !== 1 ? 's' : ''}`;
//     return value;
//   };

//   return (
//     <>
//       <TouchableOpacity
//         onPress={() => !disabled && setModalVisible(true)}
//         style={[
//           styles.selectTrigger,
//           {
//             borderColor: colors.border,
//             backgroundColor: colors.surface,
//             opacity: disabled ? 0.6 : 1,
//           },
//         ]}
//       >
//         <Text style={[styles.selectLabel, { color: colors.textSecondary }]}>{label}</Text>
//         <View style={styles.selectValueContainer}>
//           <Text style={[styles.selectValue, { color: value ? colors.text : colors.gray[400] }]}>
//             {getDisplayValue()}
//           </Text>
//           <Ionicons name="chevron-down" size={20} color={colors.gray[500]} />
//         </View>
//       </TouchableOpacity>

//       <Modal
//         visible={modalVisible}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
//             <View style={styles.modalHeader}>
//               <Text style={[styles.modalTitle, { color: colors.text }]}>{label}</Text>
//               <TouchableOpacity onPress={() => setModalVisible(false)}>
//                 <Ionicons name="close" size={24} color={colors.gray[500]} />
//               </TouchableOpacity>
//             </View>
//             <FlatList
//               data={options}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   onPress={() => {
//                     onSelect(item);
//                     setModalVisible(false);
//                   }}
//                   style={[
//                     styles.modalOption,
//                     {
//                       borderBottomColor: colors.border,
//                       backgroundColor: value === item ? colors.primary + '10' : 'transparent',
//                     },
//                   ]}
//                 >
//                   <Text style={[
//                     styles.modalOptionText,
//                     { color: value === item ? colors.primary : colors.text }
//                   ]}>
//                     {typeof item === 'number' ? `${item} month${item !== 1 ? 's' : ''}` : item}
//                   </Text>
//                   {value === item && (
//                     <Ionicons name="checkmark" size={20} color={colors.primary} />
//                   )}
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// };

// export default function PlanDetailScreen() {
//   const { id } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const { data: plan, isLoading } = useSubscriptionPlan(id);
//   const createSubscription = useCreateSubscription();

//   // Selection states
//   const [selectedSize, setSelectedSize] = useState('');
//   const [selectedFrequency, setSelectedFrequency] = useState('');
//   const [selectedPeriod, setSelectedPeriod] = useState(null);
//   const [customSize, setCustomSize] = useState('');
//   const [customFrequency, setCustomFrequency] = useState('');
//   const [calculatedPrice, setCalculatedPrice] = useState(null);
//   const [paymentMethod, setPaymentMethod] = useState('wallet');
//   const [loading, setLoading] = useState(false);

//   // Get available options based on plan type
//   const getSizeOptions = () => {
//     if (plan?.type === 'preset') return PRESET_SIZES;
//     if (plan?.type === 'one-time') return ONE_TIME_SIZES;
//     if (plan?.type === 'emergency') return EMERGENCY_SIZES;
//     return [];
//   };

//   const getFrequencyOptions = () => {
//     if (plan?.type === 'preset') return FREQUENCIES;
//     return [];
//   };

//   const getPeriodOptions = () => {
//     if (plan?.type === 'preset' || plan?.type === 'custom') return SUBSCRIPTION_PERIODS;
//     return [];
//   };

//   // Check if all required selections are made
//   const hasRequiredSelections = useCallback(() => {
//     if (!plan) return false;
    
//     if (plan.type === 'preset') {
//       return selectedSize && selectedFrequency && selectedPeriod;
//     } else if (plan.type === 'custom') {
//       return customSize && customFrequency && selectedPeriod;
//     } else if (plan.type === 'one-time' || plan.type === 'emergency') {
//       return selectedSize;
//     }
//     return false;
//   }, [plan, selectedSize, selectedFrequency, selectedPeriod, customSize, customFrequency]);

//   // Calculate price instantly when selections change
//   const updatePrice = useCallback(() => {
//     if (!plan || !hasRequiredSelections()) {
//       setCalculatedPrice(null);
//       return;
//     }

//     let size, frequency, period;

//     if (plan.type === 'preset') {
//       size = selectedSize;
//       frequency = selectedFrequency;
//       period = selectedPeriod;
//     } else if (plan.type === 'custom') {
//       size = customSize;
//       frequency = customFrequency;
//       period = selectedPeriod;
//     } else if (plan.type === 'one-time') {
//       size = selectedSize;
//       frequency = 'One-Time';
//       period = 1;
//     } else if (plan.type === 'emergency') {
//       size = selectedSize;
//       frequency = 'Emergency';
//       period = 1;
//     }

//     const price = calculatePriceFrontend(plan, size, frequency, period);
//     setCalculatedPrice(price);
//   }, [plan, hasRequiredSelections, selectedSize, selectedFrequency, selectedPeriod, customSize, customFrequency]);

//   // Update price whenever selections change
//   useEffect(() => {
//     updatePrice();
//   }, [updatePrice]);

//   useEffect(() => {
//     if (plan) {
//       // Reset selections when plan changes
//       setSelectedSize('');
//       setSelectedFrequency('');
//       setSelectedPeriod(null);
//       setCustomSize('');
//       setCustomFrequency('');
//       setCalculatedPrice(null);
//     }
//   }, [plan]);

//   const handleCreateSubscription = async () => {
//     if (!hasRequiredSelections()) {
//       showToast('Please complete all selections', 'warning');
//       return;
//     }

//     setLoading(true);
//     try {
//       let subscriptionData = {
//         plan: plan._id,
//         paymentMethod,
//       };

//       if (plan.type === 'preset') {
//         subscriptionData.size = selectedSize;
//         subscriptionData.frequency = selectedFrequency;
//         subscriptionData.subscriptionPeriod = selectedPeriod;
//       } else if (plan.type === 'custom') {
//         subscriptionData.size = customSize;
//         subscriptionData.frequency = customFrequency;
//         subscriptionData.subscriptionPeriod = selectedPeriod;
//         subscriptionData.customPlan = {
//           size: customSize,
//           frequency: customFrequency,
//           subscriptionPeriod: selectedPeriod,
//         };
//       } else if (plan.type === 'one-time') {
//         subscriptionData.size = selectedSize;
//         subscriptionData.frequency = 'One-Time';
//         subscriptionData.subscriptionPeriod = 1;
//       } else if (plan.type === 'emergency') {
//         subscriptionData.size = selectedSize;
//         subscriptionData.frequency = 'Emergency';
//         subscriptionData.subscriptionPeriod = 1;
//       }

//       const result = await createSubscription.mutateAsync(subscriptionData);

//       if (paymentMethod === 'paystack' && result.authorization_url) {
//         router.push({
//           pathname: '/(tabs)/subscriptions/pay',
//           params: {
//             url: result.authorization_url,
//             reference: result.reference,
//           },
//         });
//       } else {
//         showToast('Subscription created successfully!', 'success');
//         router.replace('/(tabs)/subscriptions');
//       }
//     } catch (error) {
//       showToast(error.response?.data?.message || 'Failed to create subscription', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (isLoading) return <LoadingIndicator fullScreen />;
//   if (!plan) return (
//     <View style={[styles.notFound, { backgroundColor: colors.background }]}>
//       <Text style={[styles.notFoundText, { color: colors.text }]}>Plan not found</Text>
//     </View>
//   );

//   const isCustomPlan = plan.type === 'custom';
//   const isPresetPlan = plan.type === 'preset';
//   const isOneTimePlan = plan.type === 'one-time';
//   const isEmergencyPlan = plan.type === 'emergency';
//   const showPeriodSelector = isPresetPlan || isCustomPlan;

//   return (
//     <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Plan Details" showBack={true} />
//       <View style={styles.content}>
//         {/* Plan Header */}
//         <Card style={styles.headerCard}>
//           <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
//           <Text style={[styles.planDescription, { color: colors.textSecondary }]}>
//             {plan.description}
//           </Text>
//           <View style={styles.featuresList}>
//             {plan.features?.map((feature, index) => (
//               <View key={index} style={styles.featureItem}>
//                 <Ionicons name="checkmark-circle" size={18} color={colors.success} />
//                 <Text style={[styles.featureItemText, { color: colors.textSecondary }]}>
//                   {feature.title}
//                 </Text>
//               </View>
//             ))}
//           </View>
//         </Card>

//         {/* Customization Options */}
//         <Card style={styles.optionsCard}>
//           <Text style={[styles.sectionTitle, { color: colors.text }]}>Customize Your Plan</Text>
          
//           {/* Cylinder Size Selector */}
//           {!isCustomPlan && (
//             <SelectDropdown
//               label="Cylinder Size"
//               value={selectedSize}
//               options={getSizeOptions()}
//               onSelect={setSelectedSize}
//               placeholder="Select cylinder size"
//               colors={colors}
//             />
//           )}

//           {/* Custom Size Input */}
//           {isCustomPlan && (
//             <View style={styles.selectorGroup}>
//               <Text style={[styles.selectorLabel, { color: colors.text }]}>Cylinder Size (kg)</Text>
//               <Text style={[styles.rangeHint, { color: colors.textSecondary }]}>
//                 Range: {plan.cylinderSizeRange?.min}kg - {plan.cylinderSizeRange?.max}kg
//               </Text>
//               <TextInput
//                 style={[
//                   styles.customInput,
//                   {
//                     backgroundColor: colors.surface,
//                     borderColor: colors.border,
//                     color: colors.text,
//                   },
//                 ]}
//                 placeholder="Enter size in kg"
//                 placeholderTextColor={colors.gray[400]}
//                 keyboardType="numeric"
//                 value={customSize}
//                 onChangeText={(text) => {
//                   setCustomSize(text);
//                   // Auto-update price as user types
//                   if (text && customFrequency && selectedPeriod) {
//                     updatePrice();
//                   }
//                 }}
//               />
//             </View>
//           )}

//           {/* Delivery Frequency Selector */}
//           {isPresetPlan && (
//             <SelectDropdown
//               label="Delivery Frequency"
//               value={selectedFrequency}
//               options={FREQUENCIES}
//               onSelect={setSelectedFrequency}
//               placeholder="Select delivery frequency"
//               colors={colors}
//             />
//           )}

//           {/* Custom Frequency Input */}
//           {isCustomPlan && (
//             <View style={styles.selectorGroup}>
//               <Text style={[styles.selectorLabel, { color: colors.text }]}>
//                 Delivery Frequency (days)
//               </Text>
//               <Text style={[styles.rangeHint, { color: colors.textSecondary }]}>
//                 Range: {plan.deliveryFrequencyRange?.min} - {plan.deliveryFrequencyRange?.max} days
//               </Text>
//               <TextInput
//                 style={[
//                   styles.customInput,
//                   {
//                     backgroundColor: colors.surface,
//                     borderColor: colors.border,
//                     color: colors.text,
//                   },
//                 ]}
//                 placeholder="Enter days between deliveries"
//                 placeholderTextColor={colors.gray[400]}
//                 keyboardType="numeric"
//                 value={customFrequency}
//                 onChangeText={(text) => {
//                   setCustomFrequency(text);
//                   if (customSize && text && selectedPeriod) {
//                     updatePrice();
//                   }
//                 }}
//               />
//             </View>
//           )}

//           {/* Subscription Period Selector */}
//           {showPeriodSelector && (
//             <SelectDropdown
//               label="Subscription Period"
//               value={selectedPeriod}
//               options={SUBSCRIPTION_PERIODS}
//               onSelect={setSelectedPeriod}
//               placeholder="Select subscription period"
//               colors={colors}
//             />
//           )}
//         </Card>

//         {/* Price Summary - Instant calculation without backend call */}
//         {calculatedPrice && (
//           <Card style={styles.priceCard}>
//             <Text style={[styles.sectionTitle, { color: colors.text }]}>Price Summary</Text>
//             <View style={styles.priceBreakdown}>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Price per kg</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   ₦{calculatedPrice.pricePerKg.toLocaleString()}
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Cylinder Size</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {calculatedPrice.sizeKg}kg
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Price per delivery</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {formatCurrency(calculatedPrice.basePrice)}
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Deliveries per month</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {calculatedPrice.deliveriesPerMonth} {calculatedPrice.deliveriesPerMonth === 1 ? 'delivery' : 'deliveries'}
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Total deliveries</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {calculatedPrice.deliveryCount} {calculatedPrice.deliveryCount === 1 ? 'delivery' : 'deliveries'}
//                 </Text>
//               </View>
//               {(isPresetPlan || isCustomPlan) && selectedPeriod && (
//                 <View style={styles.priceRow}>
//                   <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Subscription period</Text>
//                   <Text style={[styles.priceValue, { color: colors.text }]}>
//                     {selectedPeriod} {selectedPeriod === 1 ? 'month' : 'months'}
//                   </Text>
//                 </View>
//               )}
              
//               <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
//                 <Text style={[styles.totalLabel, { color: colors.text }]}>
//                   {isOneTimePlan || isEmergencyPlan ? 'One-time Payment' : 'Total Amount'}
//                 </Text>
//                 <Text style={[styles.totalValue, { color: colors.primary }]}>
//                   {formatCurrency(calculatedPrice.totalPrice)}
//                 </Text>
//               </View>

//               {!isOneTimePlan && !isEmergencyPlan && (
//                 <View style={styles.noteContainer}>
//                   <Ionicons name="information-circle-outline" size={14} color={colors.gray[500]} />
//                   <Text style={[styles.noteText, { color: colors.textSecondary }]}>
//                     First month includes an initial delivery + {calculatedPrice.deliveriesPerMonth} regular {calculatedPrice.deliveriesPerMonth === 1 ? 'delivery' : 'deliveries'}
//                   </Text>
//                 </View>
//               )}
//             </View>
//           </Card>
//         )}

//         {/* No Selection Message */}
//         {!hasRequiredSelections() && (
//           <Card style={styles.hintCard}>
//             <View style={styles.hintContent}>
//               <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
//               <Text style={[styles.hintText, { color: colors.textSecondary }]}>
//                 Please select all options above to see the price breakdown
//               </Text>
//             </View>
//           </Card>
//         )}

//         {/* Payment Method */}
//         <Card style={styles.paymentCard}>
//           <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          
//           <TouchableOpacity
//             onPress={() => setPaymentMethod('wallet')}
//             style={[
//               styles.paymentOption,
//               {
//                 borderColor: paymentMethod === 'wallet' ? colors.primary : colors.border,
//                 backgroundColor: paymentMethod === 'wallet' ? colors.primary + '10' : colors.surface,
//               },
//             ]}
//           >
//             <View style={styles.paymentOptionLeft}>
//               <Ionicons 
//                 name="wallet-outline" 
//                 size={24} 
//                 color={paymentMethod === 'wallet' ? colors.primary : colors.gray[500]} 
//               />
//               <View style={styles.paymentOptionText}>
//                 <Text style={[
//                   styles.paymentOptionTitle,
//                   { color: paymentMethod === 'wallet' ? colors.primary : colors.text }
//                 ]}>
//                   Wallet
//                 </Text>
//                 <Text style={[styles.paymentOptionDesc, { color: colors.textSecondary }]}>
//                   Pay from your wallet balance
//                 </Text>
//               </View>
//             </View>
//             {paymentMethod === 'wallet' && (
//               <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
//             )}
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => setPaymentMethod('paystack')}
//             style={[
//               styles.paymentOption,
//               {
//                 borderColor: paymentMethod === 'paystack' ? colors.primary : colors.border,
//                 backgroundColor: paymentMethod === 'paystack' ? colors.primary + '10' : colors.surface,
//               },
//             ]}
//           >
//             <View style={styles.paymentOptionLeft}>
//               <Ionicons 
//                 name="card-outline" 
//                 size={24} 
//                 color={paymentMethod === 'paystack' ? colors.primary : colors.gray[500]} 
//               />
//               <View style={styles.paymentOptionText}>
//                 <Text style={[
//                   styles.paymentOptionTitle,
//                   { color: paymentMethod === 'paystack' ? colors.primary : colors.text }
//                 ]}>
//                   Paystack
//                 </Text>
//                 <Text style={[styles.paymentOptionDesc, { color: colors.textSecondary }]}>
//                   Pay with card or bank transfer
//                 </Text>
//               </View>
//             </View>
//             {paymentMethod === 'paystack' && (
//               <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
//             )}
//           </TouchableOpacity>
//         </Card>

//         {/* Subscribe Button */}
//         <Button
//           title={
//             !hasRequiredSelections() 
//               ? 'Complete Selections to See Price'
//               : calculatedPrice 
//                 ? `Subscribe - ${formatCurrency(calculatedPrice.totalPrice)}`
//                 : 'Complete Selections'
//           }
//           onPress={handleCreateSubscription}
//           loading={loading || createSubscription.isPending}
//           disabled={!hasRequiredSelections()}
//           fullWidth
//           size="lg"
//           style={styles.subscribeButton}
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
//   notFound: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   notFoundText: {
//     fontSize: 16,
//   },
//   headerCard: {
//     marginBottom: 16,
//   },
//   planName: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   planDescription: {
//     fontSize: 14,
//     marginBottom: 16,
//     lineHeight: 20,
//   },
//   featuresList: {
//     gap: 8,
//   },
//   featureItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   featureItemText: {
//     fontSize: 13,
//   },
//   optionsCard: {
//     marginBottom: 16,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//   },
//   selectorGroup: {
//     marginBottom: 20,
//   },
//   selectorLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 8,
//   },
//   rangeHint: {
//     fontSize: 12,
//     marginBottom: 8,
//   },
//   customInput: {
//     borderWidth: 1,
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//   },
//   selectTrigger: {
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 16,
//   },
//   selectLabel: {
//     fontSize: 12,
//     marginBottom: 4,
//   },
//   selectValueContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   selectValue: {
//     fontSize: 16,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     maxHeight: '80%',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     overflow: 'hidden',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   modalOption: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//   },
//   modalOptionText: {
//     fontSize: 16,
//   },
//   priceCard: {
//     marginBottom: 16,
//   },
//   priceBreakdown: {
//     gap: 8,
//   },
//   priceRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 6,
//   },
//   priceLabel: {
//     fontSize: 14,
//   },
//   priceValue: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   totalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingTop: 12,
//     marginTop: 8,
//     borderTopWidth: 1,
//   },
//   totalLabel: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   totalValue: {
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
//   noteContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginTop: 12,
//     paddingTop: 8,
//   },
//   noteText: {
//     fontSize: 11,
//     flex: 1,
//   },
//   hintCard: {
//     marginBottom: 16,
//     padding: 16,
//   },
//   hintContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   hintText: {
//     fontSize: 13,
//     flex: 1,
//   },
//   paymentCard: {
//     marginBottom: 16,
//   },
//   paymentOption: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderWidth: 1,
//     borderRadius: 12,
//     marginBottom: 8,
//   },
//   paymentOptionLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     flex: 1,
//   },
//   paymentOptionText: {
//     flex: 1,
//   },
//   paymentOptionTitle: {
//     fontSize: 16,
//     fontWeight: '500',
//     marginBottom: 2,
//   },
//   paymentOptionDesc: {
//     fontSize: 12,
//   },
//   subscribeButton: {
//     marginTop: 8,
//   },
// });
























// // app/(tabs)/subscriptions/plans/[id].jsx
// import { useState, useEffect, useCallback } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Modal,
//   FlatList,
//   ActivityIndicator,
//   TextInput,
// } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useSubscriptionPlan } from '../../../../hooks/useSubscriptionPlans';
// import { useCreateSubscription } from '../../../../hooks/useSubscriptions';
// import { useWalletBalance } from '../../../../hooks/useWallet';
// import Card from '../../../../components/common/Card';
// import LoadingIndicator from '../../../../components/common/LoadingIndicator';
// import Button from '../../../../components/common/Button';
// import { formatCurrency } from '../../../../utils/formatting';
// import Header from '../../../../components/common/Header';

// const FREQUENCIES = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly'];
// const PRESET_SIZES = ['3kg', '6kg', '12.5kg', '25kg', '50kg'];
// const ONE_TIME_SIZES = ['5kg', '6kg', '12kg', '25kg', '50kg'];
// const EMERGENCY_SIZES = ['6kg', '12kg', '25kg', '50kg'];
// const SUBSCRIPTION_PERIODS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// // Price calculation function matching backend logic
// const calculatePriceFrontend = (plan, size, frequency, subscriptionPeriod = 1) => {
//   if (!plan) return { basePrice: 0, totalPrice: 0, deliveryCount: 0, pricePerKg: 0 };

//   // Extract numeric size value
//   const sizeKg = parseInt(String(size).replace('kg', ''), 10) || parseInt(size, 10);
  
//   // Get price per kg
//   const pricePerKg = plan.pricePerKg || 1500;
  
//   // Calculate base price per delivery
//   const basePrice = sizeKg * pricePerKg;
  
//   // Calculate number of deliveries based on frequency
//   let deliveriesPerMonth = 0;
  
//   switch (frequency) {
//     case 'Daily':
//       deliveriesPerMonth = 30;
//       break;
//     case 'Weekly':
//       deliveriesPerMonth = 4;
//       break;
//     case 'Bi-weekly':
//       deliveriesPerMonth = 2;
//       break;
//     case 'Monthly':
//       deliveriesPerMonth = 1;
//       break;
//     case 'One-Time':
//     case 'Emergency':
//       deliveriesPerMonth = 1;
//       break;
//     default:
//       deliveriesPerMonth = 1;
//   }
  
//   let totalDeliveries = 0;
  
//   if (frequency === 'One-Time' || frequency === 'Emergency') {
//     totalDeliveries = 1;
//   } else {
//     if (subscriptionPeriod === 1) {
//       totalDeliveries = deliveriesPerMonth + 1;
//     } else {
//       totalDeliveries = (deliveriesPerMonth + 1) + (deliveriesPerMonth * (subscriptionPeriod - 1));
//     }
//   }
  
//   const totalPrice = basePrice * totalDeliveries;
  
//   return {
//     basePrice,
//     totalPrice,
//     deliveryCount: totalDeliveries,
//     deliveriesPerMonth,
//     pricePerKg,
//     sizeKg,
//   };
// };

// // Custom Select Dropdown Component
// const SelectDropdown = ({ 
//   label, 
//   value, 
//   options, 
//   onSelect, 
//   placeholder = 'Select an option',
//   disabled = false,
//   colors 
// }) => {
//   const [modalVisible, setModalVisible] = useState(false);

//   const getDisplayValue = () => {
//     if (!value) return placeholder;
//     if (typeof value === 'number') return `${value} month${value !== 1 ? 's' : ''}`;
//     return value;
//   };

//   return (
//     <>
//       <TouchableOpacity
//         onPress={() => !disabled && setModalVisible(true)}
//         style={[
//           styles.selectTrigger,
//           {
//             borderColor: colors.border,
//             backgroundColor: colors.surface,
//             opacity: disabled ? 0.6 : 1,
//           },
//         ]}
//       >
//         <Text style={[styles.selectLabel, { color: colors.textSecondary }]}>{label}</Text>
//         <View style={styles.selectValueContainer}>
//           <Text style={[styles.selectValue, { color: value ? colors.text : colors.gray[400] }]}>
//             {getDisplayValue()}
//           </Text>
//           <Ionicons name="chevron-down" size={20} color={colors.gray[500]} />
//         </View>
//       </TouchableOpacity>

//       <Modal
//         visible={modalVisible}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
//             <View style={styles.modalHeader}>
//               <Text style={[styles.modalTitle, { color: colors.text }]}>{label}</Text>
//               <TouchableOpacity onPress={() => setModalVisible(false)}>
//                 <Ionicons name="close" size={24} color={colors.gray[500]} />
//               </TouchableOpacity>
//             </View>
//             <FlatList
//               data={options}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   onPress={() => {
//                     onSelect(item);
//                     setModalVisible(false);
//                   }}
//                   style={[
//                     styles.modalOption,
//                     {
//                       borderBottomColor: colors.border,
//                       backgroundColor: value === item ? colors.primary + '10' : 'transparent',
//                     },
//                   ]}
//                 >
//                   <Text style={[
//                     styles.modalOptionText,
//                     { color: value === item ? colors.primary : colors.text }
//                   ]}>
//                     {typeof item === 'number' ? `${item} month${item !== 1 ? 's' : ''}` : item}
//                   </Text>
//                   {value === item && (
//                     <Ionicons name="checkmark" size={20} color={colors.primary} />
//                   )}
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </View>
//       </Modal>
//     </>
//   );
// };

// export default function PlanDetailScreen() {
//   const { id } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const { data: plan, isLoading } = useSubscriptionPlan(id);
//   const { data: walletBalance, refetch: refetchWallet } = useWalletBalance();
//   const createSubscription = useCreateSubscription();

//   // Selection states
//   const [selectedSize, setSelectedSize] = useState('');
//   const [selectedFrequency, setSelectedFrequency] = useState('');
//   const [selectedPeriod, setSelectedPeriod] = useState(null);
//   const [customSize, setCustomSize] = useState('');
//   const [customFrequency, setCustomFrequency] = useState('');
//   const [calculatedPrice, setCalculatedPrice] = useState(null);
//   const [paymentMethod, setPaymentMethod] = useState('wallet');
//   const [loading, setLoading] = useState(false);

//   // Get available options based on plan type
//   const getSizeOptions = () => {
//     if (plan?.type === 'preset') return PRESET_SIZES;
//     if (plan?.type === 'one-time') return ONE_TIME_SIZES;
//     if (plan?.type === 'emergency') return EMERGENCY_SIZES;
//     return [];
//   };

//   const getFrequencyOptions = () => {
//     if (plan?.type === 'preset') return FREQUENCIES;
//     return [];
//   };

//   const getPeriodOptions = () => {
//     if (plan?.type === 'preset' || plan?.type === 'custom') return SUBSCRIPTION_PERIODS;
//     return [];
//   };

//   // Check if all required selections are made
//   const hasRequiredSelections = useCallback(() => {
//     if (!plan) return false;
    
//     if (plan.type === 'preset') {
//       return selectedSize && selectedFrequency && selectedPeriod;
//     } else if (plan.type === 'custom') {
//       return customSize && customFrequency && selectedPeriod;
//     } else if (plan.type === 'one-time' || plan.type === 'emergency') {
//       return selectedSize;
//     }
//     return false;
//   }, [plan, selectedSize, selectedFrequency, selectedPeriod, customSize, customFrequency]);

//   // Calculate price instantly when selections change
//   const updatePrice = useCallback(() => {
//     if (!plan || !hasRequiredSelections()) {
//       setCalculatedPrice(null);
//       return;
//     }

//     let size, frequency, period;

//     if (plan.type === 'preset') {
//       size = selectedSize;
//       frequency = selectedFrequency;
//       period = selectedPeriod;
//     } else if (plan.type === 'custom') {
//       size = customSize;
//       frequency = customFrequency;
//       period = selectedPeriod;
//     } else if (plan.type === 'one-time') {
//       size = selectedSize;
//       frequency = 'One-Time';
//       period = 1;
//     } else if (plan.type === 'emergency') {
//       size = selectedSize;
//       frequency = 'Emergency';
//       period = 1;
//     }

//     const price = calculatePriceFrontend(plan, size, frequency, period);
//     setCalculatedPrice(price);
//   }, [plan, hasRequiredSelections, selectedSize, selectedFrequency, selectedPeriod, customSize, customFrequency]);

//   // Update price whenever selections change
//   useEffect(() => {
//     updatePrice();
//   }, [updatePrice]);

//   useEffect(() => {
//     if (plan) {
//       setSelectedSize('');
//       setSelectedFrequency('');
//       setSelectedPeriod(null);
//       setCustomSize('');
//       setCustomFrequency('');
//       setCalculatedPrice(null);
//     }
//   }, [plan]);

//   // Check if wallet has sufficient balance
//   const hasSufficientWalletBalance = () => {
//     if (paymentMethod !== 'wallet') return true;
//     if (!calculatedPrice) return false;
//     return (walletBalance || 0) >= calculatedPrice.totalPrice;
//   };

//   const handleCreateSubscription = async () => {
//     if (!hasRequiredSelections()) {
//       showToast('Please complete all selections', 'warning');
//       return;
//     }

//     if (paymentMethod === 'wallet' && !hasSufficientWalletBalance()) {
//       showToast(
//         `Insufficient wallet balance. Available: ${formatCurrency(walletBalance || 0)}, Required: ${formatCurrency(calculatedPrice.totalPrice)}`,
//         'error'
//       );
//       return;
//     }

//     setLoading(true);
//     try {
//       let subscriptionData = {
//         plan: plan._id,
//         paymentMethod, // 'wallet' or 'paystack'
//       };

//       if (plan.type === 'preset') {
//         subscriptionData.size = selectedSize;
//         subscriptionData.frequency = selectedFrequency;
//         subscriptionData.subscriptionPeriod = selectedPeriod;
//       } else if (plan.type === 'custom') {
//         subscriptionData.size = customSize;
//         subscriptionData.frequency = customFrequency;
//         subscriptionData.subscriptionPeriod = selectedPeriod;
//         subscriptionData.customPlan = {
//           size: customSize,
//           frequency: customFrequency,
//           subscriptionPeriod: selectedPeriod,
//         };
//       } else if (plan.type === 'one-time') {
//         subscriptionData.size = selectedSize;
//         subscriptionData.frequency = 'One-Time';
//         subscriptionData.subscriptionPeriod = 1;
//       } else if (plan.type === 'emergency') {
//         subscriptionData.size = selectedSize;
//         subscriptionData.frequency = 'Emergency';
//         subscriptionData.subscriptionPeriod = 1;
//       }

//       const result = await createSubscription.mutateAsync(subscriptionData);

//       // Handle Paystack payment
//       if (paymentMethod === 'paystack' && result.authorization_url) {
//         router.push({
//           pathname: '/subscriptions/pay',
//           params: {
//             url: result.authorization_url,
//             reference: result.reference,
//           },
//         });
//       } 
//       // Handle wallet payment success
//       else if (paymentMethod === 'wallet') {
//         await refetchWallet(); // Refresh wallet balance
//         showToast(result.message || 'Subscription created successfully!', 'success');
//         router.replace('/subscriptions');
//       }
//       else {
//         showToast('Subscription created successfully!', 'success');
//         router.replace('/subscriptions');
//       }
//     } catch (error) {
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to create subscription';
      
//       // Handle specific wallet insufficient balance error from backend
//       if (errorMessage.toLowerCase().includes('insufficient')) {
//         showToast(`Insufficient wallet balance. Please fund your wallet or choose another payment method.`, 'error');
//       } else {
//         showToast(errorMessage, 'error');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (isLoading) return <LoadingIndicator fullScreen />;
//   if (!plan) return (
//     <View style={[styles.notFound, { backgroundColor: colors.background }]}>
//       <Text style={[styles.notFoundText, { color: colors.text }]}>Plan not found</Text>
//     </View>
//   );

//   const isCustomPlan = plan.type === 'custom';
//   const isPresetPlan = plan.type === 'preset';
//   const isOneTimePlan = plan.type === 'one-time';
//   const isEmergencyPlan = plan.type === 'emergency';
//   const showPeriodSelector = isPresetPlan || isCustomPlan;

//   return (
//     <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Plan Details" showBack={true} />
//       <View style={styles.content}>
//         {/* Plan Header */}
//         <Card style={styles.headerCard}>
//           <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
//           <Text style={[styles.planDescription, { color: colors.textSecondary }]}>
//             {plan.description}
//           </Text>
//           <View style={styles.featuresList}>
//             {plan.features?.map((feature, index) => (
//               <View key={index} style={styles.featureItem}>
//                 <Ionicons name="checkmark-circle" size={18} color={colors.success} />
//                 <Text style={[styles.featureItemText, { color: colors.textSecondary }]}>
//                   {feature.title || feature}
//                 </Text>
//               </View>
//             ))}
//           </View>
//         </Card>

//         {/* Customization Options */}
//         <Card style={styles.optionsCard}>
//           <Text style={[styles.sectionTitle, { color: colors.text }]}>Customize Your Plan</Text>
          
//           {/* Cylinder Size Selector */}
//           {!isCustomPlan && (
//             <SelectDropdown
//               label="Cylinder Size"
//               value={selectedSize}
//               options={getSizeOptions()}
//               onSelect={setSelectedSize}
//               placeholder="Select cylinder size"
//               colors={colors}
//             />
//           )}

//           {/* Custom Size Input */}
//           {isCustomPlan && (
//             <View style={styles.selectorGroup}>
//               <Text style={[styles.selectorLabel, { color: colors.text }]}>Cylinder Size (kg)</Text>
//               <Text style={[styles.rangeHint, { color: colors.textSecondary }]}>
//                 Range: {plan.cylinderSizeRange?.min}kg - {plan.cylinderSizeRange?.max}kg
//               </Text>
//               <TextInput
//                 style={[
//                   styles.customInput,
//                   {
//                     backgroundColor: colors.surface,
//                     borderColor: colors.border,
//                     color: colors.text,
//                   },
//                 ]}
//                 placeholder="Enter size in kg"
//                 placeholderTextColor={colors.gray[400]}
//                 keyboardType="numeric"
//                 value={customSize}
//                 onChangeText={(text) => {
//                   setCustomSize(text);
//                   if (text && customFrequency && selectedPeriod) {
//                     updatePrice();
//                   }
//                 }}
//               />
//             </View>
//           )}

//           {/* Delivery Frequency Selector */}
//           {isPresetPlan && (
//             <SelectDropdown
//               label="Delivery Frequency"
//               value={selectedFrequency}
//               options={FREQUENCIES}
//               onSelect={setSelectedFrequency}
//               placeholder="Select delivery frequency"
//               colors={colors}
//             />
//           )}

//           {/* Custom Frequency Input */}
//           {isCustomPlan && (
//             <View style={styles.selectorGroup}>
//               <Text style={[styles.selectorLabel, { color: colors.text }]}>
//                 Delivery Frequency (days)
//               </Text>
//               <Text style={[styles.rangeHint, { color: colors.textSecondary }]}>
//                 Range: {plan.deliveryFrequencyRange?.min} - {plan.deliveryFrequencyRange?.max} days
//               </Text>
//               <TextInput
//                 style={[
//                   styles.customInput,
//                   {
//                     backgroundColor: colors.surface,
//                     borderColor: colors.border,
//                     color: colors.text,
//                   },
//                 ]}
//                 placeholder="Enter days between deliveries"
//                 placeholderTextColor={colors.gray[400]}
//                 keyboardType="numeric"
//                 value={customFrequency}
//                 onChangeText={(text) => {
//                   setCustomFrequency(text);
//                   if (customSize && text && selectedPeriod) {
//                     updatePrice();
//                   }
//                 }}
//               />
//             </View>
//           )}

//           {/* Subscription Period Selector */}
//           {showPeriodSelector && (
//             <SelectDropdown
//               label="Subscription Period"
//               value={selectedPeriod}
//               options={SUBSCRIPTION_PERIODS}
//               onSelect={setSelectedPeriod}
//               placeholder="Select subscription period"
//               colors={colors}
//             />
//           )}
//         </Card>

//         {/* Price Summary */}
//         {calculatedPrice && (
//           <Card style={styles.priceCard}>
//             <Text style={[styles.sectionTitle, { color: colors.text }]}>Price Summary</Text>
//             <View style={styles.priceBreakdown}>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Price per kg</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   ₦{calculatedPrice.pricePerKg.toLocaleString()}
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Cylinder Size</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {calculatedPrice.sizeKg}kg
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Price per delivery</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {formatCurrency(calculatedPrice.basePrice)}
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Deliveries per month</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {calculatedPrice.deliveriesPerMonth} {calculatedPrice.deliveriesPerMonth === 1 ? 'delivery' : 'deliveries'}
//                 </Text>
//               </View>
//               <View style={styles.priceRow}>
//                 <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Total deliveries</Text>
//                 <Text style={[styles.priceValue, { color: colors.text }]}>
//                   {calculatedPrice.deliveryCount} {calculatedPrice.deliveryCount === 1 ? 'delivery' : 'deliveries'}
//                 </Text>
//               </View>
//               {(isPresetPlan || isCustomPlan) && selectedPeriod && (
//                 <View style={styles.priceRow}>
//                   <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Subscription period</Text>
//                   <Text style={[styles.priceValue, { color: colors.text }]}>
//                     {selectedPeriod} {selectedPeriod === 1 ? 'month' : 'months'}
//                   </Text>
//                 </View>
//               )}
              
//               <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
//                 <Text style={[styles.totalLabel, { color: colors.text }]}>
//                   {isOneTimePlan || isEmergencyPlan ? 'One-time Payment' : 'Total Amount'}
//                 </Text>
//                 <Text style={[styles.totalValue, { color: colors.primary }]}>
//                   {formatCurrency(calculatedPrice.totalPrice)}
//                 </Text>
//               </View>

//               {!isOneTimePlan && !isEmergencyPlan && (
//                 <View style={styles.noteContainer}>
//                   <Ionicons name="information-circle-outline" size={14} color={colors.gray[500]} />
//                   <Text style={[styles.noteText, { color: colors.textSecondary }]}>
//                     First month includes an initial delivery + {calculatedPrice.deliveriesPerMonth} regular {calculatedPrice.deliveriesPerMonth === 1 ? 'delivery' : 'deliveries'}
//                   </Text>
//                 </View>
//               )}
//             </View>
//           </Card>
//         )}

//         {/* No Selection Message */}
//         {!hasRequiredSelections() && (
//           <Card style={styles.hintCard}>
//             <View style={styles.hintContent}>
//               <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
//               <Text style={[styles.hintText, { color: colors.textSecondary }]}>
//                 Please select all options above to see the price breakdown
//               </Text>
//             </View>
//           </Card>
//         )}

//         {/* Wallet Balance Display */}
//         {paymentMethod === 'wallet' && calculatedPrice && (
//           <Card style={styles.walletCard}>
//             <View style={styles.walletBalanceRow}>
//               <Ionicons name="wallet-outline" size={24} color={colors.primary} />
//               <View style={styles.walletBalanceText}>
//                 <Text style={[styles.walletLabel, { color: colors.textSecondary }]}>Wallet Balance</Text>
//                 <Text style={[styles.walletAmount, { color: colors.text }]}>
//                   {formatCurrency(walletBalance || 0)}
//                 </Text>
//               </View>
//               {!hasSufficientWalletBalance() && (
//                 <View style={[styles.insufficientBadge, { backgroundColor: colors.error + '15' }]}>
//                   <Text style={[styles.insufficientText, { color: colors.error }]}>
//                     Insufficient Balance
//                   </Text>
//                 </View>
//               )}
//             </View>
//             {!hasSufficientWalletBalance() && (
//               <TouchableOpacity 
//                 onPress={() => router.push('/(tabs)/wallet')}
//                 style={[styles.fundWalletButton, { borderColor: colors.primary }]}
//               >
//                 <Text style={[styles.fundWalletText, { color: colors.primary }]}>Fund Wallet</Text>
//               </TouchableOpacity>
//             )}
//           </Card>
//         )}

//         {/* Payment Method */}
//         <Card style={styles.paymentCard}>
//           <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          
//           <TouchableOpacity
//             onPress={() => setPaymentMethod('wallet')}
//             style={[
//               styles.paymentOption,
//               {
//                 borderColor: paymentMethod === 'wallet' ? colors.primary : colors.border,
//                 backgroundColor: paymentMethod === 'wallet' ? colors.primary + '10' : colors.surface,
//               },
//             ]}
//           >
//             <View style={styles.paymentOptionLeft}>
//               <Ionicons 
//                 name="wallet-outline" 
//                 size={24} 
//                 color={paymentMethod === 'wallet' ? colors.primary : colors.gray[500]} 
//               />
//               <View style={styles.paymentOptionText}>
//                 <Text style={[
//                   styles.paymentOptionTitle,
//                   { color: paymentMethod === 'wallet' ? colors.primary : colors.text }
//                 ]}>
//                   Wallet
//                 </Text>
//                 <Text style={[styles.paymentOptionDesc, { color: colors.textSecondary }]}>
//                   Pay from your wallet balance
//                 </Text>
//               </View>
//             </View>
//             {paymentMethod === 'wallet' && (
//               <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
//             )}
//           </TouchableOpacity>

//           <TouchableOpacity
//             onPress={() => setPaymentMethod('paystack')}
//             style={[
//               styles.paymentOption,
//               {
//                 borderColor: paymentMethod === 'paystack' ? colors.primary : colors.border,
//                 backgroundColor: paymentMethod === 'paystack' ? colors.primary + '10' : colors.surface,
//               },
//             ]}
//           >
//             <View style={styles.paymentOptionLeft}>
//               <Ionicons 
//                 name="card-outline" 
//                 size={24} 
//                 color={paymentMethod === 'paystack' ? colors.primary : colors.gray[500]} 
//               />
//               <View style={styles.paymentOptionText}>
//                 <Text style={[
//                   styles.paymentOptionTitle,
//                   { color: paymentMethod === 'paystack' ? colors.primary : colors.text }
//                 ]}>
//                   Paystack
//                 </Text>
//                 <Text style={[styles.paymentOptionDesc, { color: colors.textSecondary }]}>
//                   Pay with card or bank transfer
//                 </Text>
//               </View>
//             </View>
//             {paymentMethod === 'paystack' && (
//               <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
//             )}
//           </TouchableOpacity>
//         </Card>

//         {/* Subscribe Button */}
//         <Button
//           title={
//             !hasRequiredSelections() 
//               ? 'Complete Selections to See Price'
//               : calculatedPrice 
//                 ? `Subscribe - ${formatCurrency(calculatedPrice.totalPrice)}`
//                 : 'Complete Selections'
//           }
//           onPress={handleCreateSubscription}
//           loading={loading || createSubscription.isPending}
//           disabled={!hasRequiredSelections() || (paymentMethod === 'wallet' && !hasSufficientWalletBalance())}
//           fullWidth
//           size="lg"
//           style={styles.subscribeButton}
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
//   notFound: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   notFoundText: {
//     fontSize: 16,
//   },
//   headerCard: {
//     marginBottom: 16,
//   },
//   planName: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   planDescription: {
//     fontSize: 14,
//     marginBottom: 16,
//     lineHeight: 20,
//   },
//   featuresList: {
//     gap: 8,
//   },
//   featureItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   featureItemText: {
//     fontSize: 13,
//   },
//   optionsCard: {
//     marginBottom: 16,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//   },
//   selectorGroup: {
//     marginBottom: 20,
//   },
//   selectorLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 8,
//   },
//   rangeHint: {
//     fontSize: 12,
//     marginBottom: 8,
//   },
//   customInput: {
//     borderWidth: 1,
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//   },
//   selectTrigger: {
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 16,
//   },
//   selectLabel: {
//     fontSize: 12,
//     marginBottom: 4,
//   },
//   selectValueContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   selectValue: {
//     fontSize: 16,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'flex-end',
//   },
//   modalContent: {
//     maxHeight: '80%',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     overflow: 'hidden',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   modalOption: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//   },
//   modalOptionText: {
//     fontSize: 16,
//   },
//   priceCard: {
//     marginBottom: 16,
//   },
//   priceBreakdown: {
//     gap: 8,
//   },
//   priceRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: 6,
//   },
//   priceLabel: {
//     fontSize: 14,
//   },
//   priceValue: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   totalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingTop: 12,
//     marginTop: 8,
//     borderTopWidth: 1,
//   },
//   totalLabel: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   totalValue: {
//     fontSize: 22,
//     fontWeight: 'bold',
//   },
//   noteContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginTop: 12,
//     paddingTop: 8,
//   },
//   noteText: {
//     fontSize: 11,
//     flex: 1,
//   },
//   hintCard: {
//     marginBottom: 16,
//     padding: 16,
//   },
//   hintContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   hintText: {
//     fontSize: 13,
//     flex: 1,
//   },
//   walletCard: {
//     marginBottom: 16,
//     padding: 16,
//   },
//   walletBalanceRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   walletBalanceText: {
//     flex: 1,
//   },
//   walletLabel: {
//     fontSize: 12,
//   },
//   walletAmount: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   insufficientBadge: {
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   insufficientText: {
//     fontSize: 11,
//     fontWeight: '500',
//   },
//   fundWalletButton: {
//     marginTop: 12,
//     paddingVertical: 8,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderRadius: 8,
//   },
//   fundWalletText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   paymentCard: {
//     marginBottom: 16,
//   },
//   paymentOption: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderWidth: 1,
//     borderRadius: 12,
//     marginBottom: 8,
//   },
//   paymentOptionLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     flex: 1,
//   },
//   paymentOptionText: {
//     flex: 1,
//   },
//   paymentOptionTitle: {
//     fontSize: 16,
//     fontWeight: '500',
//     marginBottom: 2,
//   },
//   paymentOptionDesc: {
//     fontSize: 12,
//   },
//   subscribeButton: {
//     marginTop: 8,
//   },
// });



















// app/(tabs)/subscriptions/plans/[id].jsx
import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../../contexts/ThemeContext';
import { useToast } from '../../../../contexts/ToastContext';
import { useSubscriptionPlan } from '../../../../hooks/useSubscriptionPlans';
import { useCreateSubscription } from '../../../../hooks/useSubscriptions';
import { useWalletBalance } from '../../../../hooks/useWallet';
import Card from '../../../../components/common/Card';
import LoadingIndicator from '../../../../components/common/LoadingIndicator';
import Button from '../../../../components/common/Button';
import { formatCurrency } from '../../../../utils/formatting';
import Header from '../../../../components/common/Header';

const FREQUENCIES = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly'];
const PRESET_SIZES = ['3kg', '6kg', '12.5kg', '25kg', '50kg'];
const ONE_TIME_SIZES = ['5kg', '6kg', '12kg', '25kg', '50kg'];
const EMERGENCY_SIZES = ['6kg', '12kg', '25kg', '50kg'];
const SUBSCRIPTION_PERIODS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

// Price calculation function matching backend logic
const calculatePriceFrontend = (plan, size, frequency, subscriptionPeriod = 1) => {
  if (!plan) return { basePrice: 0, totalPrice: 0, deliveryCount: 0, pricePerKg: 0 };

  const sizeKg = parseInt(String(size).replace('kg', ''), 10) || parseInt(size, 10);
  const pricePerKg = plan.pricePerKg || 1500;
  const basePrice = sizeKg * pricePerKg;
  
  let deliveriesPerMonth = 0;
  switch (frequency) {
    case 'Daily': deliveriesPerMonth = 30; break;
    case 'Weekly': deliveriesPerMonth = 4; break;
    case 'Bi-weekly': deliveriesPerMonth = 2; break;
    case 'Monthly': deliveriesPerMonth = 1; break;
    case 'One-Time':
    case 'Emergency': deliveriesPerMonth = 1; break;
    default: deliveriesPerMonth = 1;
  }
  
  let totalDeliveries = 0;
  if (frequency === 'One-Time' || frequency === 'Emergency') {
    totalDeliveries = 1;
  } else {
    if (subscriptionPeriod === 1) {
      totalDeliveries = deliveriesPerMonth + 1;
    } else {
      totalDeliveries = (deliveriesPerMonth + 1) + (deliveriesPerMonth * (subscriptionPeriod - 1));
    }
  }
  
  const totalPrice = basePrice * totalDeliveries;
  
  return {
    basePrice,
    totalPrice,
    deliveryCount: totalDeliveries,
    deliveriesPerMonth,
    pricePerKg,
    sizeKg,
  };
};

// Custom Select Dropdown Component
const SelectDropdown = ({ 
  label, 
  value, 
  options, 
  onSelect, 
  placeholder = 'Select an option',
  disabled = false,
  colors 
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const getDisplayValue = () => {
    if (!value) return placeholder;
    if (typeof value === 'number') return `${value} month${value !== 1 ? 's' : ''}`;
    return value;
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => !disabled && setModalVisible(true)}
        style={[
          styles.selectTrigger,
          {
            borderColor: colors.border,
            backgroundColor: colors.surface,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
      >
        <Text style={[styles.selectLabel, { color: colors.textSecondary }]}>{label}</Text>
        <View style={styles.selectValueContainer}>
          <Text style={[styles.selectValue, { color: value ? colors.text : colors.gray[400] }]}>
            {getDisplayValue()}
          </Text>
          <Ionicons name="chevron-down" size={20} color={colors.gray[500]} />
        </View>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>{label}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.gray[500]} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={options}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    setModalVisible(false);
                  }}
                  style={[
                    styles.modalOption,
                    {
                      borderBottomColor: colors.border,
                      backgroundColor: value === item ? colors.primary + '10' : 'transparent',
                    },
                  ]}
                >
                  <Text style={[
                    styles.modalOptionText,
                    { color: value === item ? colors.primary : colors.text }
                  ]}>
                    {typeof item === 'number' ? `${item} month${item !== 1 ? 's' : ''}` : item}
                  </Text>
                  {value === item && (
                    <Ionicons name="checkmark" size={20} color={colors.primary} />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};

export default function PlanDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: plan, isLoading } = useSubscriptionPlan(id);
  const { data: walletBalance, refetch: refetchWallet } = useWalletBalance();
  const createSubscription = useCreateSubscription();

  // Selection states
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFrequency, setSelectedFrequency] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState(null);
  const [customSize, setCustomSize] = useState('');
  const [customFrequency, setCustomFrequency] = useState('');
  const [calculatedPrice, setCalculatedPrice] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('wallet');
  const [loading, setLoading] = useState(false);

  // Get available options based on plan type
  const getSizeOptions = () => {
    if (plan?.type === 'preset') return PRESET_SIZES;
    if (plan?.type === 'one-time') return ONE_TIME_SIZES;
    if (plan?.type === 'emergency') return EMERGENCY_SIZES;
    return [];
  };

  const getFrequencyOptions = () => {
    if (plan?.type === 'preset') return FREQUENCIES;
    return [];
  };

  const getPeriodOptions = () => {
    if (plan?.type === 'preset' || plan?.type === 'custom') return SUBSCRIPTION_PERIODS;
    return [];
  };

  // Check if all required selections are made
  const hasRequiredSelections = useCallback(() => {
    if (!plan) return false;
    
    if (plan.type === 'preset') {
      return selectedSize && selectedFrequency && selectedPeriod;
    } else if (plan.type === 'custom') {
      return customSize && customFrequency && selectedPeriod;
    } else if (plan.type === 'one-time' || plan.type === 'emergency') {
      return selectedSize;
    }
    return false;
  }, [plan, selectedSize, selectedFrequency, selectedPeriod, customSize, customFrequency]);

  // Calculate price instantly when selections change
  const updatePrice = useCallback(() => {
    if (!plan || !hasRequiredSelections()) {
      setCalculatedPrice(null);
      return;
    }

    let size, frequency, period;

    if (plan.type === 'preset') {
      size = selectedSize;
      frequency = selectedFrequency;
      period = selectedPeriod;
    } else if (plan.type === 'custom') {
      size = customSize;
      frequency = customFrequency;
      period = selectedPeriod;
    } else if (plan.type === 'one-time') {
      size = selectedSize;
      frequency = 'One-Time';
      period = 1;
    } else if (plan.type === 'emergency') {
      size = selectedSize;
      frequency = 'Emergency';
      period = 1;
    }

    const price = calculatePriceFrontend(plan, size, frequency, period);
    setCalculatedPrice(price);
  }, [plan, hasRequiredSelections, selectedSize, selectedFrequency, selectedPeriod, customSize, customFrequency]);

  // Update price whenever selections change
  useEffect(() => {
    updatePrice();
  }, [updatePrice]);

  useEffect(() => {
    if (plan) {
      setSelectedSize('');
      setSelectedFrequency('');
      setSelectedPeriod(null);
      setCustomSize('');
      setCustomFrequency('');
      setCalculatedPrice(null);
    }
  }, [plan]);

  // Check if wallet has sufficient balance
  const hasSufficientWalletBalance = () => {
    if (paymentMethod !== 'wallet') return true;
    if (!calculatedPrice) return false;
    return (walletBalance || 0) >= calculatedPrice.totalPrice;
  };

  const handleCreateSubscription = async () => {
    if (!hasRequiredSelections()) {
      showToast('Please complete all selections', 'warning');
      return;
    }

    if (paymentMethod === 'wallet' && !hasSufficientWalletBalance()) {
      showToast(
        `Insufficient wallet balance. Available: ${formatCurrency(walletBalance || 0)}, Required: ${formatCurrency(calculatedPrice.totalPrice)}`,
        'error'
      );
      return;
    }

    setLoading(true);
    try {
      let subscriptionData = {
        plan: plan._id,
        paymentMethod,
      };

      if (plan.type === 'preset') {
        subscriptionData.size = selectedSize;
        subscriptionData.frequency = selectedFrequency;
        subscriptionData.subscriptionPeriod = selectedPeriod;
      } else if (plan.type === 'custom') {
        subscriptionData.size = customSize;
        subscriptionData.frequency = customFrequency;
        subscriptionData.subscriptionPeriod = selectedPeriod;
        subscriptionData.customPlan = {
          size: customSize,
          frequency: customFrequency,
          subscriptionPeriod: selectedPeriod,
        };
      } else if (plan.type === 'one-time') {
        subscriptionData.size = selectedSize;
        subscriptionData.frequency = 'One-Time';
        subscriptionData.subscriptionPeriod = 1;
      } else if (plan.type === 'emergency') {
        subscriptionData.size = selectedSize;
        subscriptionData.frequency = 'Emergency';
        subscriptionData.subscriptionPeriod = 1;
      }

      const result = await createSubscription.mutateAsync(subscriptionData);

      // Handle Paystack payment
      if (paymentMethod === 'paystack' && result.authorization_url) {
        router.push({
          pathname: '/subscriptions/pay',
          params: {
            url: result.authorization_url,
            reference: result.reference,
          },
        });
      } 
      // Handle wallet payment success with redirect to callback
      else if (paymentMethod === 'wallet') {
        await refetchWallet(); // Refresh wallet balance
        
        // Redirect to wallet callback screen with subscription payment info
        router.push({
          pathname: '/subscriptions/callback',
          params: {
            reference: result.data?.reference || result.reference,
            amount: calculatedPrice.totalPrice.toString(),
            type: 'subscription',
            status: 'success',
            subscriptionId: result.data?._id || result.subscriptionId,
            planName: plan.name,
            paymentMethod: 'wallet'
          },
        });
      }
      else {
        showToast('Subscription created successfully!', 'success');
        router.replace('/subscriptions');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create subscription';
      
      // Handle specific wallet insufficient balance error from backend
      if (errorMessage.toLowerCase().includes('insufficient')) {
        showToast(`Insufficient wallet balance. Please fund your wallet or choose another payment method.`, 'error');
      } else {
        showToast(errorMessage, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!plan) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Plan not found</Text>
    </View>
  );

  const isCustomPlan = plan.type === 'custom';
  const isPresetPlan = plan.type === 'preset';
  const isOneTimePlan = plan.type === 'one-time';
  const isEmergencyPlan = plan.type === 'emergency';
  const showPeriodSelector = isPresetPlan || isCustomPlan;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Plan Details" showBack={true} />
      <View style={styles.content}>
        {/* Plan Header */}
        <Card style={styles.headerCard}>
          <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
          <Text style={[styles.planDescription, { color: colors.textSecondary }]}>
            {plan.description}
          </Text>
          <View style={styles.featuresList}>
            {plan.features?.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                <Text style={[styles.featureItemText, { color: colors.textSecondary }]}>
                  {feature.title || feature}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Customization Options */}
        <Card style={styles.optionsCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Customize Your Plan</Text>
          
          {/* Cylinder Size Selector */}
          {!isCustomPlan && (
            <SelectDropdown
              label="Cylinder Size"
              value={selectedSize}
              options={getSizeOptions()}
              onSelect={setSelectedSize}
              placeholder="Select cylinder size"
              colors={colors}
            />
          )}

          {/* Custom Size Input */}
          {isCustomPlan && (
            <View style={styles.selectorGroup}>
              <Text style={[styles.selectorLabel, { color: colors.text }]}>Cylinder Size (kg)</Text>
              <Text style={[styles.rangeHint, { color: colors.textSecondary }]}>
                Range: {plan.cylinderSizeRange?.min}kg - {plan.cylinderSizeRange?.max}kg
              </Text>
              <TextInput
                style={[
                  styles.customInput,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
                placeholder="Enter size in kg"
                placeholderTextColor={colors.gray[400]}
                keyboardType="numeric"
                value={customSize}
                onChangeText={(text) => {
                  setCustomSize(text);
                  if (text && customFrequency && selectedPeriod) {
                    updatePrice();
                  }
                }}
              />
            </View>
          )}

          {/* Delivery Frequency Selector */}
          {isPresetPlan && (
            <SelectDropdown
              label="Delivery Frequency"
              value={selectedFrequency}
              options={FREQUENCIES}
              onSelect={setSelectedFrequency}
              placeholder="Select delivery frequency"
              colors={colors}
            />
          )}

          {/* Custom Frequency Input */}
          {isCustomPlan && (
            <View style={styles.selectorGroup}>
              <Text style={[styles.selectorLabel, { color: colors.text }]}>
                Delivery Frequency (days)
              </Text>
              <Text style={[styles.rangeHint, { color: colors.textSecondary }]}>
                Range: {plan.deliveryFrequencyRange?.min} - {plan.deliveryFrequencyRange?.max} days
              </Text>
              <TextInput
                style={[
                  styles.customInput,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
                placeholder="Enter days between deliveries"
                placeholderTextColor={colors.gray[400]}
                keyboardType="numeric"
                value={customFrequency}
                onChangeText={(text) => {
                  setCustomFrequency(text);
                  if (customSize && text && selectedPeriod) {
                    updatePrice();
                  }
                }}
              />
            </View>
          )}

          {/* Subscription Period Selector */}
          {showPeriodSelector && (
            <SelectDropdown
              label="Subscription Period"
              value={selectedPeriod}
              options={SUBSCRIPTION_PERIODS}
              onSelect={setSelectedPeriod}
              placeholder="Select subscription period"
              colors={colors}
            />
          )}
        </Card>

        {/* Price Summary */}
        {calculatedPrice && (
          <Card style={styles.priceCard}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Price Summary</Text>
            <View style={styles.priceBreakdown}>
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Price per kg</Text>
                <Text style={[styles.priceValue, { color: colors.text }]}>
                  ₦{calculatedPrice.pricePerKg.toLocaleString()}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Cylinder Size</Text>
                <Text style={[styles.priceValue, { color: colors.text }]}>
                  {calculatedPrice.sizeKg}kg
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Price per delivery</Text>
                <Text style={[styles.priceValue, { color: colors.text }]}>
                  {formatCurrency(calculatedPrice.basePrice)}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Deliveries per month</Text>
                <Text style={[styles.priceValue, { color: colors.text }]}>
                  {calculatedPrice.deliveriesPerMonth} {calculatedPrice.deliveriesPerMonth === 1 ? 'delivery' : 'deliveries'}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Total deliveries</Text>
                <Text style={[styles.priceValue, { color: colors.text }]}>
                  {calculatedPrice.deliveryCount} {calculatedPrice.deliveryCount === 1 ? 'delivery' : 'deliveries'}
                </Text>
              </View>
              {(isPresetPlan || isCustomPlan) && selectedPeriod && (
                <View style={styles.priceRow}>
                  <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Subscription period</Text>
                  <Text style={[styles.priceValue, { color: colors.text }]}>
                    {selectedPeriod} {selectedPeriod === 1 ? 'month' : 'months'}
                  </Text>
                </View>
              )}
              
              <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
                <Text style={[styles.totalLabel, { color: colors.text }]}>
                  {isOneTimePlan || isEmergencyPlan ? 'One-time Payment' : 'Total Amount'}
                </Text>
                <Text style={[styles.totalValue, { color: colors.primary }]}>
                  {formatCurrency(calculatedPrice.totalPrice)}
                </Text>
              </View>

              {!isOneTimePlan && !isEmergencyPlan && (
                <View style={styles.noteContainer}>
                  <Ionicons name="information-circle-outline" size={14} color={colors.gray[500]} />
                  <Text style={[styles.noteText, { color: colors.textSecondary }]}>
                    First month includes an initial delivery + {calculatedPrice.deliveriesPerMonth} regular {calculatedPrice.deliveriesPerMonth === 1 ? 'delivery' : 'deliveries'}
                  </Text>
                </View>
              )}
            </View>
          </Card>
        )}

        {/* No Selection Message */}
        {!hasRequiredSelections() && (
          <Card style={styles.hintCard}>
            <View style={styles.hintContent}>
              <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
              <Text style={[styles.hintText, { color: colors.textSecondary }]}>
                Please select all options above to see the price breakdown
              </Text>
            </View>
          </Card>
        )}

        {/* Wallet Balance Display */}
        {paymentMethod === 'wallet' && calculatedPrice && (
          <Card style={styles.walletCard}>
            <View style={styles.walletBalanceRow}>
              <Ionicons name="wallet-outline" size={24} color={colors.primary} />
              <View style={styles.walletBalanceText}>
                <Text style={[styles.walletLabel, { color: colors.textSecondary }]}>Wallet Balance</Text>
                <Text style={[styles.walletAmount, { color: colors.text }]}>
                  {formatCurrency(walletBalance || 0)}
                </Text>
              </View>
              {!hasSufficientWalletBalance() && (
                <View style={[styles.insufficientBadge, { backgroundColor: colors.error + '15' }]}>
                  <Text style={[styles.insufficientText, { color: colors.error }]}>
                    Insufficient Balance
                  </Text>
                </View>
              )}
            </View>
            {!hasSufficientWalletBalance() && (
              <TouchableOpacity 
                onPress={() => router.push('/(tabs)/wallet/top-up')}
                style={[styles.fundWalletButton, { borderColor: colors.primary }]}
              >
                <Text style={[styles.fundWalletText, { color: colors.primary }]}>Fund Wallet</Text>
              </TouchableOpacity>
            )}
          </Card>
        )}

        {/* Payment Method */}
        <Card style={styles.paymentCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          
          <TouchableOpacity
            onPress={() => setPaymentMethod('wallet')}
            style={[
              styles.paymentOption,
              {
                borderColor: paymentMethod === 'wallet' ? colors.primary : colors.border,
                backgroundColor: paymentMethod === 'wallet' ? colors.primary + '10' : colors.surface,
              },
            ]}
          >
            <View style={styles.paymentOptionLeft}>
              <Ionicons 
                name="wallet-outline" 
                size={24} 
                color={paymentMethod === 'wallet' ? colors.primary : colors.gray[500]} 
              />
              <View style={styles.paymentOptionText}>
                <Text style={[
                  styles.paymentOptionTitle,
                  { color: paymentMethod === 'wallet' ? colors.primary : colors.text }
                ]}>
                  Wallet
                </Text>
                <Text style={[styles.paymentOptionDesc, { color: colors.textSecondary }]}>
                  Pay from your wallet balance
                </Text>
              </View>
            </View>
            {paymentMethod === 'wallet' && (
              <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setPaymentMethod('paystack')}
            style={[
              styles.paymentOption,
              {
                borderColor: paymentMethod === 'paystack' ? colors.primary : colors.border,
                backgroundColor: paymentMethod === 'paystack' ? colors.primary + '10' : colors.surface,
              },
            ]}
          >
            <View style={styles.paymentOptionLeft}>
              <Ionicons 
                name="card-outline" 
                size={24} 
                color={paymentMethod === 'paystack' ? colors.primary : colors.gray[500]} 
              />
              <View style={styles.paymentOptionText}>
                <Text style={[
                  styles.paymentOptionTitle,
                  { color: paymentMethod === 'paystack' ? colors.primary : colors.text }
                ]}>
                  Paystack
                </Text>
                <Text style={[styles.paymentOptionDesc, { color: colors.textSecondary }]}>
                  Pay with card or bank transfer
                </Text>
              </View>
            </View>
            {paymentMethod === 'paystack' && (
              <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
            )}
          </TouchableOpacity>
        </Card>

        {/* Subscribe Button */}
        <Button
          title={
            !hasRequiredSelections() 
              ? 'Complete Selections to See Price'
              : calculatedPrice 
                ? `Subscribe - ${formatCurrency(calculatedPrice.totalPrice)}`
                : 'Complete Selections'
          }
          onPress={handleCreateSubscription}
          loading={loading || createSubscription.isPending}
          disabled={!hasRequiredSelections() || (paymentMethod === 'wallet' && !hasSufficientWalletBalance())}
          fullWidth
          size="lg"
          style={styles.subscribeButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
  },
  headerCard: {
    marginBottom: 16,
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  planDescription: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureItemText: {
    fontSize: 13,
  },
  optionsCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  selectorGroup: {
    marginBottom: 20,
  },
  selectorLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  rangeHint: {
    fontSize: 12,
    marginBottom: 8,
  },
  customInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  selectTrigger: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  selectLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  selectValueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectValue: {
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    maxHeight: '80%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  modalOptionText: {
    fontSize: 16,
  },
  priceCard: {
    marginBottom: 16,
  },
  priceBreakdown: {
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  priceLabel: {
    fontSize: 14,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingTop: 8,
  },
  noteText: {
    fontSize: 11,
    flex: 1,
  },
  hintCard: {
    marginBottom: 16,
    padding: 16,
  },
  hintContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hintText: {
    fontSize: 13,
    flex: 1,
  },
  walletCard: {
    marginBottom: 16,
    padding: 16,
  },
  walletBalanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  walletBalanceText: {
    flex: 1,
  },
  walletLabel: {
    fontSize: 12,
  },
  walletAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  insufficientBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  insufficientText: {
    fontSize: 11,
    fontWeight: '500',
  },
  fundWalletButton: {
    marginTop: 12,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
  },
  fundWalletText: {
    fontSize: 14,
    fontWeight: '500',
  },
  paymentCard: {
    marginBottom: 16,
  },
  paymentOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 8,
  },
  paymentOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  paymentOptionText: {
    flex: 1,
  },
  paymentOptionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  paymentOptionDesc: {
    fontSize: 12,
  },
  subscribeButton: {
    marginTop: 8,
  },
});