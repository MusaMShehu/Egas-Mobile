// app/(tabs)/delivery/remnant.jsx
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../../contexts/ThemeContext';
import { useToast } from '../../../../contexts/ToastContext';
import { useRemnant, useRequestRemnantDelivery, useConfirmRemnant } from '../../../../hooks/useDeliveries';
import Card from '../../../../components/common/Card';
import LoadingIndicator from '../../../../components/common/LoadingIndicator';
import Button from '../../../../components/common/Button';
import EmptyState from '../../../../components/common/EmptyState';
import StatusBadge from '../../../../components/common/StatusBadge';
import { formatDate } from '../../../../utils/formatting';
import Header from '../../../../components/common/Header';

export default function RemnantScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestedKg, setRequestedKg] = useState('');
  const [confirmNotes, setConfirmNotes] = useState('');
  
  const { data: remnant, isLoading, refetch } = useRemnant();
  const requestDelivery = useRequestRemnantDelivery();
  const confirmRemnant = useConfirmRemnant();

  const current = remnant?.current;
  const pendingConfirmations = remnant?.pendingConfirmations || [];
  const history = remnant?.history || [];
  const canRequestDelivery = remnant?.canRequestDelivery || false;

  const handleRequestDelivery = async () => {
    const kg = parseFloat(requestedKg);
    if (isNaN(kg) || kg < 6) {
      showToast('Minimum 6kg required for delivery', 'warning');
      return;
    }
    if (kg > (current?.accumulatedKg || 0)) {
      showToast(`Only ${current?.accumulatedKg}kg available`, 'warning');
      return;
    }

    try {
      await requestDelivery.mutateAsync({ requestedKg: kg });
      showToast('Delivery requested successfully!', 'success');
      setShowRequestModal(false);
      setRequestedKg('');
      refetch();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to request delivery', 'error');
    }
  };

  const handleConfirmRemnant = async () => {
    try {
      await confirmRemnant.mutateAsync({ notes: confirmNotes });
      showToast('Remnant entries confirmed!', 'success');
      setConfirmNotes('');
      refetch();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to confirm', 'error');
    }
  };

  if (isLoading) return <LoadingIndicator fullScreen />;

  const hasRemnant = current && current.accumulatedKg > 0;
  const needsConfirmation = pendingConfirmations.length > 0;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Remnant Gas " showBack={true} />
      <View style={styles.content}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Remnant Gas from Previous Deliveries</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            Track and request delivery of your accumulated remnant gas from previous incomplete deliveries.
          </Text>
        </View>

        {/* Accumulated Amount Card */}
        <Card style={styles.amountCard}>
          <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>Accumulated Remnant</Text>
          <Text style={[styles.amountValue, { color: colors.primary }]}>
            {current?.accumulatedKg || 0} kg
          </Text>
          <Text style={[styles.amountNote, { color: colors.textSecondary }]}>
            Minimum 6kg required for delivery
          </Text>
          
          {canRequestDelivery && (
            <Button
              title="Request Delivery"
              onPress={() => setShowRequestModal(true)}
              fullWidth
              style={styles.requestButton}
            />
          )}
        </Card>

        {/* Pending Confirmation Section */}
        {needsConfirmation && (
          <Card style={styles.confirmCard}>
            <View style={styles.confirmHeader}>
              <Ionicons name="alert-circle" size={24} color={colors.warning} />
              <Text style={[styles.confirmTitle, { color: colors.text }]}>Pending Confirmation</Text>
            </View>
            <Text style={[styles.confirmMessage, { color: colors.textSecondary }]}>
              You have {pendingConfirmations.length} pending remnant entrie(s) totaling{' '}
              {pendingConfirmations.reduce((sum, p) => sum + p.remaining, 0)}kg.
              Please confirm these to make them available for delivery.
            </Text>
            <Button
              title="Confirm All Entries"
              onPress={() => {
                Alert.alert(
                  'Confirm Remnant Entries',
                  'Are you sure you want to confirm all pending remnant entries?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Confirm', onPress: handleConfirmRemnant },
                  ]
                );
              }}
              variant="warning"
              fullWidth
            />
          </Card>
        )}

        {/* Partial Deliveries List */}
        {current?.partialDeliveries?.length > 0 && (
          <Card style={styles.listCard}>
            <Text style={[styles.listTitle, { color: colors.text }]}>Partial Deliveries</Text>
            {current.partialDeliveries.map((item, index) => (
              <View key={index} style={[styles.listItem, { borderBottomColor: colors.border }]}>
                <View>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>
                    Delivered: {item.delivered}kg
                  </Text>
                  <Text style={[styles.itemSubtitle, { color: colors.textSecondary }]}>
                    Remaining: {item.remaining}kg added to remnant
                  </Text>
                  <Text style={[styles.itemDate, { color: colors.gray[400] }]}>
                    {formatDate(item.date)}
                  </Text>
                </View>
                {item.confirmed ? (
                  <View style={[styles.confirmedBadge, { backgroundColor: colors.success + '15' }]}>
                    <Text style={[styles.confirmedText, { color: colors.success }]}>Confirmed</Text>
                  </View>
                ) : (
                  <View style={[styles.pendingBadge, { backgroundColor: colors.warning + '15' }]}>
                    <Text style={[styles.pendingText, { color: colors.warning }]}>Pending</Text>
                  </View>
                )}
              </View>
            ))}
          </Card>
        )}

        {/* Delivery Requests History */}
        {current?.deliveryRequests?.length > 0 && (
          <Card style={styles.listCard}>
            <Text style={[styles.listTitle, { color: colors.text }]}>Delivery Requests</Text>
            {current.deliveryRequests.map((item, index) => (
              <View key={index} style={[styles.listItem, { borderBottomColor: colors.border }]}>
                <View>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>
                    Requested: {item.requestedKg}kg
                  </Text>
                  <Text style={[styles.itemDate, { color: colors.gray[400] }]}>
                    {formatDate(item.date)}
                  </Text>
                </View>
                <StatusBadge status={item.status} size="sm" />
              </View>
            ))}
          </Card>
        )}

        {/* Delivery History */}
        {history.length > 0 && (
          <Card style={styles.listCard}>
            <Text style={[styles.listTitle, { color: colors.text }]}>Delivery History</Text>
            {history.map((item, index) => (
              <View key={index} style={[styles.listItem, { borderBottomColor: colors.border }]}>
                <View>
                  <Text style={[styles.itemTitle, { color: colors.text }]}>
                    {item.planDetails?.planName || 'Gas Delivery'}
                  </Text>
                  <Text style={[styles.itemSubtitle, { color: colors.textSecondary }]}>
                    {item.requestedKg}kg
                  </Text>
                  <Text style={[styles.itemDate, { color: colors.gray[400] }]}>
                    {formatDate(item.deliveryDate)}
                  </Text>
                </View>
                <StatusBadge status={item.status} size="sm" />
              </View>
            ))}
          </Card>
        )}

        {/* Empty State */}
        {!hasRemnant && history.length === 0 && (
          <EmptyState
            icon="cube-outline"
            title="No Remnant Gas"
            message="Partial deliveries will accumulate here. When you have at least 6kg, you can request a delivery."
          />
        )}
      </View>

      {/* Request Delivery Modal */}
      <Modal
        visible={showRequestModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowRequestModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Request Delivery</Text>
              <TouchableOpacity onPress={() => setShowRequestModal(false)}>
                <Ionicons name="close" size={24} color={colors.gray[500]} />
              </TouchableOpacity>
            </View>
            
            <Text style={[styles.modalMessage, { color: colors.textSecondary }]}>
              Available: {current?.accumulatedKg}kg
            </Text>
            
            <TextInput
              style={[
                styles.amountInput,
                {
                  backgroundColor: colors.gray[100],
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Enter amount in kg (min 6kg)"
              placeholderTextColor={colors.gray[400]}
              value={requestedKg}
              onChangeText={setRequestedKg}
              keyboardType="numeric"
            />
            
            <View style={styles.modalButtons}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => setShowRequestModal(false)}
                style={styles.modalButton}
              />
              <Button
                title="Request Delivery"
                onPress={handleRequestDelivery}
                loading={requestDelivery.isPending}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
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
  header: {
    marginHorizontal: -16,
    marginTop: -16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  amountCard: {
    alignItems: 'center',
    padding: 24,
    marginTop: 16,
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  amountValue: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  amountNote: {
    fontSize: 12,
    marginBottom: 16,
  },
  requestButton: {
    marginTop: 8,
  },
  confirmCard: {
    marginBottom: 16,
    padding: 16,
  },
  confirmHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  confirmTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  confirmMessage: {
    fontSize: 14,
    marginBottom: 16,
  },
  listCard: {
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 12,
    marginBottom: 2,
  },
  itemDate: {
    fontSize: 11,
  },
  confirmedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  confirmedText: {
    fontSize: 11,
    fontWeight: '600',
  },
  pendingBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pendingText: {
    fontSize: 11,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalMessage: {
    fontSize: 14,
    marginBottom: 16,
  },
  amountInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
  },
});