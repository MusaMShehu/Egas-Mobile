// app/(tabs)/cart/index.jsx
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';
import useCartStore from '../../stores/cartStore';
import Card from '../../components/common/Card';
import LoadingIndicator from '../../components/common/LoadingIndicator';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import QuantitySelector from '../../components/common/QuantitySelector';
import { formatCurrency } from '../../utils/formatting';

export default function Cart() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { items, isLoading, fetchCart, updateQuantity, removeItem, clearCart } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleUpdateQuantity = async (productId, newQuantity) => {
    await updateQuantity(productId, newQuantity);
  };

  const handleRemoveItem = (productId, name) => {
    Alert.alert(
      'Remove Item',
      `Remove ${name} from cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: async () => {
            await removeItem(productId);
            showToast('Item removed', 'success');
          },
        },
      ]
    );
  };

  const handleClearCart = () => {
    if (items.length === 0) return;
    Alert.alert(
      'Clear Cart',
      'Remove all items from cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: async () => {
            await clearCart();
            showToast('Cart cleared', 'success');
          },
        },
      ]
    );
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      showToast('Add items to cart before checkout', 'warning');
      return;
    }
    router.push('/(tabs)/orders/create');
  };

  if (isLoading) return <LoadingIndicator fullScreen />;

  if (items.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          message="Add products to your cart to get started"
          actionTitle="Browse Products"
          onAction={() => router.push('/(tabs)/products')}
        />
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <Card style={styles.cartItem}>
      <View style={styles.itemRow}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.itemImage} />
        ) : (
          <View style={[styles.itemImagePlaceholder, { backgroundColor: colors.gray[100] }]}>
            <Ionicons name="cube-outline" size={24} color={colors.gray[400]} />
          </View>
        )}
        
        <View style={styles.itemDetails}>
          <View style={styles.itemHeader}>
            <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={1}>
              {item.name || 'Product'}
            </Text>
            <TouchableOpacity onPress={() => handleRemoveItem(item.product, item.name)}>
              <Ionicons name="trash-outline" size={20} color={colors.error} />
            </TouchableOpacity>
          </View>
          
          <Text style={[styles.itemPrice, { color: colors.primary }]}>
            {formatCurrency(item.price)}
          </Text>
          
          <View style={styles.itemActions}>
            <QuantitySelector
              quantity={item.quantity}
              onIncrease={() => handleUpdateQuantity(item.product, item.quantity + 1)}
              onDecrease={() => {
                if (item.quantity <= 1) {
                  handleRemoveItem(item.product, item.name);
                } else {
                  handleUpdateQuantity(item.product, item.quantity - 1);
                }
              }}
              size="sm"
            />
            <Text style={[styles.itemTotal, { color: colors.text }]}>
              {formatCurrency(item.price * item.quantity)}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.product}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Cart ({items.length} items)
            </Text>
            <TouchableOpacity onPress={handleClearCart}>
              <Text style={[styles.clearText, { color: colors.error }]}>Clear All</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {/* Footer */}
      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <View style={styles.footerRow}>
          <Text style={[styles.footerLabel, { color: colors.textSecondary }]}>Subtotal</Text>
          <Text style={[styles.footerValue, { color: colors.text }]}>{formatCurrency(total)}</Text>
        </View>
        <View style={styles.footerRow}>
          <Text style={[styles.footerLabel, { color: colors.textSecondary }]}>Delivery</Text>
          <Text style={[styles.footerValue, { color: colors.textSecondary }]}>Calculated at checkout</Text>
        </View>
        
        <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
          <Text style={[styles.totalValue, { color: colors.primary }]}>{formatCurrency(total)}</Text>
        </View>
        
        <Button
          title="Proceed to Checkout"
          onPress={handleCheckout}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearText: {
    fontSize: 14,
    fontWeight: '500',
  },
  cartItem: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  itemImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  footerLabel: {
    fontSize: 14,
  },
  footerValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});