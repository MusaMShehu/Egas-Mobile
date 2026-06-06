// app/(tabs)/orders/create.jsx
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import useCartStore from '../../../stores/cartStore';
import useAuthStore from '../../../stores/authStore';
import { useCreateOrder } from '../../../hooks/useOrders';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import { formatCurrency } from '../../../utils/formatting';

export default function CreateOrder() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const createOrder = useCreateOrder();
  
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || '');
  const [paymentMethod, setPaymentMethod] = useState('wallet');
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (items.length === 0) {
      showToast('Add items to cart first', 'warning');
      router.back();
    }
  }, [items]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = deliveryOption === 'express' ? 1000 : 0;
  const finalTotal = total + deliveryFee;

  const validateForm = () => {
    const newErrors = {};
    if (!address.trim()) newErrors.address = 'Address is required';
    if (!city.trim()) newErrors.city = 'City is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const orderData = {
      products: items.map(item => ({
        product: item.product,
        quantity: item.quantity,
      })),
      address: `${address}, ${city}`,
      city,
      deliveryOption,
      paymentMethod,
    };

    try {
      const response = await createOrder.mutateAsync(orderData);
      
      if (paymentMethod === 'paystack' && response.data?.authorization_url) {
        await clearCart();
        router.push({
          pathname: '/(tabs)/orders/pay',
          params: {
            url: response.data.authorization_url,
            reference: response.data.reference,
          },
        });
      } else {
        await clearCart();
        showToast('Order placed successfully!', 'success');
        router.replace('/(tabs)/orders');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to create order', 'error');
    }
  };

  const DeliveryOption = ({ option, label, fee, icon }) => (
    <TouchableOpacity
      onPress={() => setDeliveryOption(option)}
      style={[
        styles.deliveryOption,
        {
          borderColor: deliveryOption === option ? colors.primary : colors.border,
          backgroundColor: deliveryOption === option ? colors.primary + '10' : colors.surface,
        },
      ]}
    >
      <Ionicons name={icon} size={24} color={deliveryOption === option ? colors.primary : colors.gray[500]} />
      <View style={styles.deliveryOptionInfo}>
        <Text style={[
          styles.deliveryOptionTitle,
          { color: deliveryOption === option ? colors.primary : colors.text }
        ]}>
          {label}
        </Text>
        <Text style={[styles.deliveryOptionFee, { color: colors.textSecondary }]}>
          {fee === 0 ? 'Free' : formatCurrency(fee)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const PaymentOption = ({ method, label, description, icon }) => (
    <TouchableOpacity
      onPress={() => setPaymentMethod(method)}
      style={[
        styles.paymentOption,
        {
          borderColor: paymentMethod === method ? colors.primary : colors.border,
          backgroundColor: paymentMethod === method ? colors.primary + '10' : colors.surface,
        },
      ]}
    >
      <View style={styles.paymentOptionLeft}>
        <Ionicons name={icon} size={24} color={paymentMethod === method ? colors.primary : colors.gray[500]} />
        <View style={styles.paymentOptionInfo}>
          <Text style={[
            styles.paymentOptionTitle,
            { color: paymentMethod === method ? colors.primary : colors.text }
          ]}>
            {label}
          </Text>
          <Text style={[styles.paymentOptionDescription, { color: colors.textSecondary }]}>
            {description}
          </Text>
        </View>
      </View>
      {paymentMethod === method && (
        <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Order Summary */}
        <Card style={styles.summaryCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Order Summary</Text>
          
          {items.map((item, index) => (
            <View key={index} style={[styles.orderItem, { borderBottomColor: colors.border }]}>
              <Text style={[styles.orderItemName, { color: colors.text }]}>
                {item.name} x{item.quantity}
              </Text>
              <Text style={[styles.orderItemPrice, { color: colors.text }]}>
                {formatCurrency(item.price * item.quantity)}
              </Text>
            </View>
          ))}
          
          <View style={styles.summaryTotals}>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Subtotal</Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>{formatCurrency(total)}</Text>
            </View>
            {deliveryFee > 0 && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Delivery Fee</Text>
                <Text style={[styles.summaryValue, { color: colors.text }]}>{formatCurrency(deliveryFee)}</Text>
              </View>
            )}
            <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
              <Text style={[styles.totalAmount, { color: colors.primary }]}>{formatCurrency(finalTotal)}</Text>
            </View>
          </View>
        </Card>

        {/* Delivery Address */}
        <Card style={styles.addressCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Address</Text>
          <Input
            label="Street Address"
            value={address}
            onChangeText={setAddress}
            placeholder="Enter your street address"
            leftIcon="location-outline"
            error={errors.address}
          />
          <Input
            label="City"
            value={city}
            onChangeText={setCity}
            placeholder="Enter your city"
            leftIcon="business-outline"
            error={errors.city}
          />
        </Card>

        {/* Delivery Options */}
        <Card style={styles.deliveryCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Option</Text>
          <DeliveryOption option="standard" label="Standard" fee={0} icon="time-outline" />
          <DeliveryOption option="express" label="Express" fee={1000} icon="flash-outline" />
        </Card>

        {/* Payment Method */}
        <Card style={styles.paymentCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Payment Method</Text>
          <PaymentOption 
            method="wallet" 
            label="Wallet" 
            description="Pay from your wallet balance"
            icon="wallet-outline"
          />
          <PaymentOption 
            method="paystack" 
            label="Paystack" 
            description="Pay with card or bank transfer"
            icon="card-outline"
          />
        </Card>

        {/* Submit Button */}
        <Button
          title={`Place Order - ${formatCurrency(finalTotal)}`}
          onPress={handleSubmit}
          loading={createOrder.isPending}
          fullWidth
          size="lg"
          style={styles.submitButton}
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
  summaryCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  orderItemName: {
    fontSize: 14,
    flex: 1,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: '500',
  },
  summaryTotals: {
    marginTop: 12,
    paddingTop: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  addressCard: {
    marginBottom: 16,
  },
  deliveryCard: {
    marginBottom: 16,
  },
  deliveryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 8,
  },
  deliveryOptionInfo: {
    flex: 1,
  },
  deliveryOptionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  deliveryOptionFee: {
    fontSize: 12,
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
  paymentOptionInfo: {
    flex: 1,
  },
  paymentOptionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  paymentOptionDescription: {
    fontSize: 12,
  },
  submitButton: {
    marginTop: 8,
  },
});