// app/(tabs)/delivery/confirm/[id].jsx
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../../../contexts/ThemeContext';
import { useToast } from '../../../../../contexts/ToastContext';
import { useDelivery, useConfirmDelivery } from '../../../../../hooks/useDeliveries';
import Card from '../../../../../components/common/Card';
import LoadingIndicator from '../../../../../components/common/LoadingIndicator';
import Button from '../../../../../components/common/Button';
import { formatDateTime } from '../../../../../utils/formatting';
import Header from '../../../../../components/common/Header';

export default function ConfirmDeliveryScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [notes, setNotes] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const { data: delivery, isLoading } = useDelivery(id);
  const confirmDelivery = useConfirmDelivery();

  const handleConfirm = async () => {
    try {
      await confirmDelivery.mutateAsync({ id, notes });
      setIsConfirmed(true);
      showToast('Delivery confirmed successfully!', 'success');
      setTimeout(() => {
        router.back();
      }, 2000);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to confirm delivery', 'error');
    }
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!delivery) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Delivery not found</Text>
    </View>
  );

  if (isConfirmed) {
    return (
      <View style={[styles.successContainer, { backgroundColor: colors.background }]}>
        <View style={[styles.successCard, { backgroundColor: colors.surface }]}>
          <View style={[styles.successIcon, { backgroundColor: colors.success + '20' }]}>
            <Ionicons name="checkmark-circle" size={60} color={colors.success} />
          </View>
          <Text style={[styles.successTitle, { color: colors.text }]}>Delivery Confirmed!</Text>
          <Text style={[styles.successMessage, { color: colors.textSecondary }]}>
            Thank you for confirming your delivery. Your gas has been recorded.
          </Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.successButton}>
            <Text style={[styles.successButtonText, { color: colors.primary }]}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Confirm Delievry" showBack={true} />
        {/* Delivery Info Card */}
        <Card style={styles.infoCard}>
          <View style={styles.deliveryHeader}>
            <Ionicons name="cube-outline" size={32} color={colors.primary} />
            <Text style={[styles.deliveryId, { color: colors.primary }]}>
              #{delivery._id?.slice(-8)}
            </Text>
          </View>
          
          <Text style={[styles.planName, { color: colors.text }]}>
            {delivery.planDetails?.planName || 'Gas Delivery'}
          </Text>
          <Text style={[styles.planDetails, { color: colors.textSecondary }]}>
            {delivery.planDetails?.size} - {delivery.planDetails?.frequency || 'One-time'}
          </Text>
          
          <View style={styles.deliveryDate}>
            <Ionicons name="calendar-outline" size={16} color={colors.gray[500]} />
            <Text style={[styles.dateText, { color: colors.textSecondary }]}>
              Delivered on {formatDateTime(delivery.deliveredAt || delivery.deliveryDate)}
            </Text>
          </View>
        </Card>

        {/* Confirmation Form */}
        <Card style={styles.formCard}>
          <Text style={[styles.formTitle, { color: colors.text }]}>Confirm Your Delivery</Text>
          <Text style={[styles.formSubtitle, { color: colors.textSecondary }]}>
            Please confirm that you have received your gas delivery in good condition.
          </Text>

          <View style={styles.confirmOptions}>
            <TouchableOpacity 
              style={[styles.confirmOption, { borderColor: colors.border }]}
              onPress={() => setNotes('')}
            >
              <Ionicons name="checkmark-circle" size={24} color={colors.success} />
              <Text style={[styles.confirmOptionText, { color: colors.text }]}>
                Received in good condition
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.notesLabel, { color: colors.textSecondary }]}>
            Additional Notes (Optional)
          </Text>
          <TextInput
            style={[
              styles.notesInput,
              {
                backgroundColor: colors.gray[100],
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
            placeholder="e.g., Delivery was late, cylinder had minor damage, etc."
            placeholderTextColor={colors.gray[400]}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Button
            title="Confirm Delivery"
            onPress={handleConfirm}
            loading={confirmDelivery.isPending}
            fullWidth
            size="lg"
            style={styles.confirmButton}
          />
        </Card>

        {/* Important Note */}
        <View style={styles.noteContainer}>
          <Ionicons name="information-circle-outline" size={20} color={colors.gray[500]} />
          <Text style={[styles.noteText, { color: colors.textSecondary }]}>
            By confirming, you acknowledge that you have received the gas delivery.
            This helps us maintain accurate delivery records.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successCard: {
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    width: '100%',
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  successMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  successButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  successButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
  },
  deliveryHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  deliveryId: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planDetails: {
    fontSize: 14,
    marginBottom: 12,
  },
  deliveryDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  dateText: {
    fontSize: 13,
  },
  formCard: {
    padding: 20,
    marginBottom: 16,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  confirmOptions: {
    marginBottom: 20,
  },
  confirmOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: '#F0FDF4',
  },
  confirmOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  notesLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  notesInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
    fontSize: 14,
    marginBottom: 20,
  },
  confirmButton: {
    marginTop: 8,
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 12,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
});