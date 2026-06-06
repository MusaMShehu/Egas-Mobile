// app/(admin)/products/[id].jsx
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useQuery } from '@tanstack/react-query';
import { adminAPI } from '../../../api/endpoints';
import { useUpdateProduct, useDeleteProduct } from '../../../hooks/useAdmin';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import LoadingIndicator from '../../../components/common/LoadingIndicator';

const CATEGORIES = ['gas', 'accessory'];

export default function EditProduct() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const { data: product, isLoading } = useQuery({
    queryKey: ['admin-product', id],
    queryFn: () => adminAPI.getProduct(id).then(res => res.data.data),
    enabled: !!id,
  });

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: 'gas',
    isActive: true,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        stock: product.stock?.toString() || '',
        category: product.category || 'gas',
        isActive: product.isActive !== false,
      });
    }
  }, [product]);

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Product name is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.price) newErrors.price = 'Price is required';
    else if (isNaN(parseFloat(form.price))) newErrors.price = 'Invalid price';
    if (!form.stock) newErrors.stock = 'Stock quantity is required';
    else if (isNaN(parseInt(form.stock))) newErrors.stock = 'Invalid stock';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    updateProduct.mutate(
      {
        id,
        data: {
          name: form.name.trim(),
          description: form.description.trim(),
          price: parseFloat(form.price),
          stock: parseInt(form.stock),
          category: form.category,
          isActive: form.isActive,
        },
      },
      {
        onSuccess: () => {
          showToast('Product updated successfully', 'success');
          router.back();
        },
        onError: (err) => showToast(err.message, 'error'),
      }
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteProduct.mutate(id, {
              onSuccess: () => {
                showToast('Product deleted', 'success');
                router.back();
              },
              onError: () => showToast('Failed to delete product', 'error'),
            });
          },
        },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!product) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Product not found</Text>
    </View>
  );

  const CategoryButton = ({ category, label }) => (
    <TouchableOpacity
      onPress={() => setForm(prev => ({ ...prev, category }))}
      style={[
        styles.categoryButton,
        {
          backgroundColor: form.category === category ? colors.primary : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.categoryButtonText,
          { color: form.category === category ? '#fff' : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Edit Product</Text>

        {/* Product Image */}
        {product.images?.[0]?.url && (
          <Image source={{ uri: product.images[0].url }} style={styles.productImage} />
        )}

        <Card style={styles.formCard}>
          <Input
            label="Product Name"
            value={form.name}
            onChangeText={(text) => setForm(prev => ({ ...prev, name: text }))}
            placeholder="Product name"
            error={errors.name}
          />

          <Input
            label="Description"
            value={form.description}
            onChangeText={(text) => setForm(prev => ({ ...prev, description: text }))}
            placeholder="Product description"
            multiline
            numberOfLines={4}
            error={errors.description}
          />

          <Input
            label="Price (₦)"
            value={form.price}
            onChangeText={(text) => setForm(prev => ({ ...prev, price: text }))}
            keyboardType="decimal-pad"
            placeholder="0.00"
            error={errors.price}
          />

          <Input
            label="Stock Quantity"
            value={form.stock}
            onChangeText={(text) => setForm(prev => ({ ...prev, stock: text }))}
            keyboardType="number-pad"
            placeholder="0"
            error={errors.stock}
          />

          <Text style={[styles.categoryLabel, { color: colors.textSecondary }]}>Category</Text>
          <View style={styles.categoryButtons}>
            <CategoryButton category="gas" label="Gas" />
            <CategoryButton category="accessory" label="Accessory" />
          </View>

          {/* Status Toggle */}
          <TouchableOpacity
            onPress={() => setForm(prev => ({ ...prev, isActive: !prev.isActive }))}
            style={[
              styles.statusToggle,
              {
                backgroundColor: form.isActive ? colors.success + '15' : colors.error + '15',
                borderColor: form.isActive ? colors.success : colors.error,
              },
            ]}
          >
            <Text style={[styles.statusLabel, { color: form.isActive ? colors.success : colors.error }]}>
              Product Status
            </Text>
            <Text style={[styles.statusValue, { color: form.isActive ? colors.success : colors.error }]}>
              {form.isActive ? 'ACTIVE' : 'INACTIVE'}
            </Text>
          </TouchableOpacity>
        </Card>

        <View style={styles.actionButtons}>
          <Button
            title="Update Product"
            onPress={handleSubmit}
            loading={updateProduct.isPending}
            style={styles.updateButton}
          />
          <Button            title="Delete Product"
            variant="danger"
            onPress={handleDelete}
            style={styles.deleteButton}
          />
        </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  productImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  formCard: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    marginTop: 4,
  },
  categoryButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  statusToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  updateButton: {
    flex: 1,
  },
  deleteButton: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
  },
});