// app/(tabs)/products/[id].jsx
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useProduct } from '../../../hooks/useProducts';
import useCartStore from '../../../stores/cartStore';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import Button from '../../../components/common/Button';
import QuantitySelector from '../../../components/common/QuantitySelector';
import { formatCurrency } from '../../../utils/formatting';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: product, isLoading } = useProduct(id);
  const { addToCart } = useCartStore();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await addToCart(id, quantity);
      showToast('Product added to cart', 'success');
    } catch (error) {
      showToast('Failed to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!product) return <Text style={styles.notFound}>Product not found</Text>;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Product Image */}
      <View style={styles.imageContainer}>
        {product.images?.[0]?.url ? (
          <Image
            source={{ uri: product.images[0].url }}
            style={styles.productImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.placeholderImage, { backgroundColor: colors.gray[100] }]}>
            <Ionicons name="cube-outline" size={80} color={colors.gray[400]} />
          </View>
        )}
        
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: colors.surface }]}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.shareButton, { backgroundColor: colors.surface }]}>
          <Ionicons name="share-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Product Info */}
      <View style={styles.content}>
        <Card style={styles.infoCard}>
          <View style={styles.productHeader}>
            <View style={styles.productTitleContainer}>
              <Text style={[styles.productName, { color: colors.text }]}>{product.name}</Text>
              <Text style={[styles.productCategory, { color: colors.textSecondary }]}>
                {product.category}
              </Text>
            </View>
            <View style={[styles.stockBadge, { backgroundColor: product.stock > 0 ? colors.success + '15' : colors.error + '15' }]}>
              <Text style={[styles.stockText, { color: product.stock > 0 ? colors.success : colors.error }]}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </Text>
            </View>
          </View>

          <Text style={[styles.productPrice, { color: colors.primary }]}>
            {formatCurrency(product.price)}
          </Text>
          
          <Text style={[styles.stockInfo, { color: colors.textSecondary }]}>
            Available: {product.stock} units
          </Text>
        </Card>

        <Card style={styles.descriptionCard}>
          <Text style={[styles.descriptionTitle, { color: colors.text }]}>Description</Text>
          <Text style={[styles.descriptionText, { color: colors.textSecondary }]}>
            {product.description}
          </Text>
        </Card>

        {product.stock > 0 && (
          <Card style={styles.quantityCard}>
            <Text style={[styles.quantityTitle, { color: colors.text }]}>Quantity</Text>
            <QuantitySelector
              quantity={quantity}
              onIncrease={() => setQuantity(q => Math.min(q + 1, product.stock))}
              onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
              max={product.stock}
              size="lg"
            />
            
            <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total:</Text>
              <Text style={[styles.totalAmount, { color: colors.primary }]}>
                {formatCurrency(product.price * quantity)}
              </Text>
            </View>

            <Button
              title="Add to Cart"
              onPress={handleAddToCart}
              loading={adding}
              icon="cart-outline"
              fullWidth
              size="lg"
            />
          </Card>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 300,
  },
  placeholderImage: {
    width: '100%',
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 48,
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shareButton: {
    position: 'absolute',
    top: 48,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
    marginTop: -20,
  },
  infoCard: {
    marginBottom: 16,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productTitleContainer: {
    flex: 1,
  },
  productName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 14,
    textTransform: 'capitalize',
  },
  stockBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  stockText: {
    fontSize: 12,
    fontWeight: '600',
  },
  productPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  stockInfo: {
    fontSize: 12,
  },
  descriptionCard: {
    marginBottom: 16,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
  },
  quantityCard: {
    marginBottom: 16,
  },
  quantityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginTop: 16,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  notFound: {
    padding: 20,
    textAlign: 'center',
  },
});