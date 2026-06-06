// app/(tabs)/support/create.jsx
import { useState } from 'react';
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
import { useCreateTicket } from '../../../hooks/useSupport';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import { TICKET_CATEGORIES } from '../../../utils/constants';
import Header from '../../../components/common/Header';

export default function CreateTicket() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const createTicket = useCreateTicket();
  
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('other');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!subject.trim()) newErrors.subject = 'Subject is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const formData = new FormData();
    formData.append('subject', subject.trim());
    formData.append('description', description.trim());
    formData.append('category', category);

    createTicket.mutate(formData, {
      onSuccess: () => {
        showToast('Ticket created successfully', 'success');
        router.back();
      },
      onError: (err) => {
        showToast(err.response?.data?.message || 'Failed to create ticket', 'error');
      },
    });
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'order': return 'receipt-outline';
      case 'delivery': return 'bicycle-outline';
      case 'payment': return 'card-outline';
      case 'subscription': return 'calendar-outline';
      case 'account': return 'person-outline';
      case 'product': return 'cube-outline';
      default: return 'help-circle-outline';
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Create Support Ticket" showBack={true} />
      <View style={styles.content}>
        <Card style={styles.formCard}>
          <Input
            label="Subject"
            value={subject}
            onChangeText={setSubject}
            placeholder="Brief summary of your issue"
            error={errors.subject}
          />

          <Input
            label="Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your issue in detail"
            multiline
            numberOfLines={5}
            error={errors.description}
          />

          <Text style={[styles.categoryLabel, { color: colors.textSecondary }]}>Category</Text>
          <View style={styles.categoryGrid}>
            {TICKET_CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[
                  styles.categoryOption,
                  {
                    borderColor: category === cat ? colors.primary : colors.border,
                    backgroundColor: category === cat ? colors.primary + '10' : colors.surface,
                  },
                ]}
              >
                <Ionicons 
                  name={getCategoryIcon(cat)} 
                  size={20} 
                  color={category === cat ? colors.primary : colors.gray[500]} 
                />
                <Text style={[
                  styles.categoryText,
                  { color: category === cat ? colors.primary : colors.text }
                ]}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Button
          title="Submit Ticket"
          onPress={handleSubmit}
          loading={createTicket.isPending}
          fullWidth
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
  formCard: {
    marginBottom: 24,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 12,
    marginTop: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});