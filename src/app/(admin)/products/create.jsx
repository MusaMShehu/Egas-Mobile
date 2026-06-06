// app/(admin)/products/create.jsx
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useCreateProduct } from '../../../hooks/useAdmin';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';

const CATEGORIES = ['gas', 'accessory'];

export default function CreateProduct() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const mutation = useCreateProduct();
  
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: 'gas',
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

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

    const formData = new FormData();
    formData.append('name', form.name.trim());
    formData.append('description', form.description.trim());
    formData.append('price', parseFloat(form.price));
    formData.append('stock', parseInt(form.stock));
    formData.append('category', form.category);
    
    if (image) {
      formData.append('images', {
        uri: image.uri,
        type: 'image/jpeg',
        name: 'product-image.jpg',
      });
    }

    mutation.mutate(formData, {
      onSuccess: () => {
        showToast('Product created successfully', 'success');
        router.back();
      },
      onError: (error) => {
        showToast(error.response?.data?.message || 'Failed to create product', 'error');
      },
    });
  };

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
        <Text style={[styles.title, { color: colors.text }]}>Create New Product</Text>

        <Card style={styles.formCard}>
          <Input
            label="Product Name"
            value={form.name}
            onChangeText={(text) => setForm(prev => ({ ...prev, name: text }))}
            placeholder="e.g., 12.5kg Cooking Gas"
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
        </Card>

        {/* Image Picker */}
        <Card style={styles.imageCard}>
          <Text style={[styles.imageLabel, { color: colors.textSecondary }]}>Product Image</Text>
          <View style={styles.imageButtons}>
            <TouchableOpacity
              onPress={pickImage}
              style={[styles.imageButton, { borderColor: colors.border }]}
            >
              <Ionicons name="images-outline" size={24} color={colors.gray[600]} />
              <Text style={[styles.imageButtonText, { color: colors.textSecondary }]}>Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={takePhoto}
              style={[styles.imageButton, { borderColor: colors.border }]}
            >
              <Ionicons name="camera-outline" size={24} color={colors.gray[600]} />
              <Text style={[styles.imageButtonText, { color: colors.textSecondary }]}>Camera</Text>
            </TouchableOpacity>
          </View>

          {image && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: image.uri }} style={styles.imagePreview} />
              <TouchableOpacity onPress={() => setImage(null)} style={styles.removeImageButton}>
                <Ionicons name="close-circle" size={28} color={colors.error} />
              </TouchableOpacity>
            </View>
          )}
        </Card>

        <Button
          title="Create Product"
          onPress={handleSubmit}
          loading={mutation.isPending}
          fullWidth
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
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
  imageCard: {
    marginBottom: 24,
  },
  imageLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 12,
  },
  imageButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  imageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
  imageButtonText: {
    fontSize: 14,
  },
  imagePreviewContainer: {
    position: 'relative',
    marginTop: 16,
    alignItems: 'center',
  },
  imagePreview: {
    width: 150,
    height: 150,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 14,
  },
  submitButton: {
    marginTop: 8,
  },
});