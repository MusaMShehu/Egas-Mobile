// app/(tabs)/products/index.jsx
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  Image,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useProducts } from '../../../hooks/useProducts';
import useCartStore from '../../../stores/cartStore';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import EmptyState from '../../../components/common/EmptyState';
import Button from '../../../components/common/Button';
import { formatCurrency } from '../../../utils/formatting';

export default function Products() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: products, isLoading, error, refetch } = useProducts();
  const { addToCart } = useCartStore();
  
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [cartQuantities, setCartQuantities] = useState({});
  const [addingProduct, setAddingProduct] = useState(null);

  const filteredProducts = products?.filter(
    p => p.name?.toLowerCase().includes(search.toLowerCase()) && p.isActive
  ) || [];

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const handleAddToCart = async (productId) => {
    setAddingProduct(productId);
    try {
      const qty = cartQuantities[productId] || 1;
      await addToCart(productId, qty);
      setCartQuantities(prev => ({ ...prev, [productId]: 1 }));
      showToast('Added to cart', 'success');
    } catch (error) {
      showToast('Failed to add to cart', 'error');
    } finally {
      setAddingProduct(null);
    }
  };

  const updateQuantity = (productId, delta) => {
    setCartQuantities(prev => {
      const current = prev[productId] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  if (isLoading) return <LoadingIndicator fullScreen message="Loading products..." />;

  const renderProduct = ({ item }) => (
    <Card style={styles.productCard}>
      <TouchableOpacity onPress={() => router.push(`/(tabs)/products/${item._id}`)}>
        {item.images?.[0]?.url && (
          <Image
            source={{ uri: item.images[0].url }}
            style={styles.productImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.productCategory, { color: colors.textSecondary }]}>
            {item.category}
          </Text>
          <Text style={[styles.productPrice, { color: colors.primary }]}>
            {formatCurrency(item.price)}
          </Text>
          <Text style={[styles.productStock, { color: colors.gray[400] }]}>
            Stock: {item.stock} available
          </Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.cartActions}>
        <View style={styles.quantitySelector}>
          <TouchableOpacity
            onPress={() => updateQuantity(item._id, -1)}
            style={[styles.quantityButton, { backgroundColor: colors.gray[100] }]}
          >
            <Ionicons name="remove" size={16} color={colors.gray[600]} />
          </TouchableOpacity>
          <Text style={[styles.quantityText, { color: colors.text }]}>
            {cartQuantities[item._id] || 1}
          </Text>
          <TouchableOpacity
            onPress={() => updateQuantity(item._id, 1)}
            style={[styles.quantityButton, { backgroundColor: colors.gray[100] }]}
          >
            <Ionicons name="add" size={16} color={colors.gray[600]} />
          </TouchableOpacity>
        </View>
        <Button
          title="Add to Cart"
          onPress={() => handleAddToCart(item._id)}
          size="sm"
          loading={addingProduct === item._id}
        />
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={[styles.searchBar, { backgroundColor: colors.gray[100] }]}>
          <Ionicons name="search-outline" size={20} color={colors.gray[400]} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search products..."
            placeholderTextColor={colors.gray[400]}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No products found"
            message={search ? 'Try a different search term' : 'Check back later for new products'}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 16,
  },
  listContent: {
    paddingVertical: 12,
    flexGrow: 1,
  },
  productCard: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  productImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
  },
  productInfo: {
    marginBottom: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 14,
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  productStock: {
    fontSize: 12,
    marginTop: 2,
  },
  cartActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 12,
  },
});