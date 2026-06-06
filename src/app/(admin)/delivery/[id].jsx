// app/(admin)/delivery/[id].jsx
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminAPI } from '../../../api/endpoints';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import Button from '../../../components/common/Button';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatDateTime } from '../../../utils/formatting';

const DELIVERY_STATUSES = ['pending', 'assigned', 'in-transit', 'delivered'];

export default function AdminDeliveryDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const { data: delivery, isLoading } = useQuery({
    queryKey: ['admin-delivery', id],
    queryFn: () => adminAPI.getDelivery(id).then(res => res.data.data),
    enabled: !!id,
  });

  const updateDelivery = useMutation({
    mutationFn: ({ id, data }) => adminAPI.updateDelivery(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-delivery', id] });
      queryClient.invalidateQueries({ queryKey: ['admin-deliveries'] });
      showToast('Delivery updated', 'success');
    },
  });

  const handleStatusChange = (newStatus) => {
    Alert.alert(
      'Update Delivery Status',
      `Change status to ${newStatus}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: () => updateDelivery.mutate({ id, data: { status: newStatus } }),
        },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!delivery) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Delivery not found</Text>
    </View>
  );

  const StatusButton = ({ status, label }) => (
    <TouchableOpacity
      onPress={() => handleStatusChange(status)}
      style={[
        styles.statusButton,
        {
          backgroundColor: delivery.status === status ? colors.primary : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.statusButtonText,
          { color: delivery.status === status ? '#fff' : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Delivery Header */}
        <Card style={styles.headerCard}>
          <View style={styles.deliveryHeader}>
            <Text style={[styles.deliveryId, { color: colors.text }]}>#{delivery.deliveryId}</Text>
            <StatusBadge status={delivery.status} size="lg" />
          </View>
          <Text style={[styles.createdDate, { color: colors.textSecondary }]}>
            Created: {formatDateTime(delivery.createdAt)}
          </Text>
        </Card>

        {/* Customer Information */}
        <Card style={styles.customerCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Customer Information</Text>
          <Text style={[styles.customerName, { color: colors.text }]}>
            {delivery.customerName || 'Unknown Customer'}
          </Text>
          <Text style={[styles.customerDetail, { color: colors.textSecondary }]}>
            Phone: {delivery.customerPhone || 'N/A'}
          </Text>
          <Text style={[styles.customerDetail, { color: colors.textSecondary }]}>
            Email: {delivery.customerEmail || 'N/A'}
          </Text>
        </Card>

        {/* Delivery Details */}
        <Card style={styles.detailsCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Delivery Address</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{delivery.address}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Scheduled Date</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {formatDateTime(delivery.deliveryDate)}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Order Reference</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>#{delivery.orderId}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Product</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {delivery.productName || delivery.planDetails?.planName || 'N/A'}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Quantity</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {delivery.quantity || '1'}
            </Text>
          </View>
        </Card>

        {/* Delivery Person */}
        {delivery.deliveryPerson && (
          <Card style={styles.deliveryPersonCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Personnel</Text>
            <View style={styles.deliveryPersonInfo}>
              <Ionicons name="person-circle-outline" size={48} color={colors.primary} />
              <View style={styles.deliveryPersonDetails}>
                <Text style={[styles.deliveryPersonName, { color: colors.text }]}>
                  {delivery.deliveryPerson.name}
                </Text>
                <Text style={[styles.deliveryPersonPhone, { color: colors.textSecondary }]}>
                  {delivery.deliveryPerson.phone}
                </Text>
              </View>
            </View>
          </Card>
        )}

        {/* Update Status */}
        <Card style={styles.statusCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Update Status</Text>
          <View style={styles.statusButtons}>
            {DELIVERY_STATUSES.map(status => (
              <StatusButton key={status} status={status} label={status} />
            ))}
          </View>
        </Card>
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
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  deliveryId: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  createdDate: {
    fontSize: 12,
  },
  customerCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  customerDetail: {
    fontSize: 14,
    marginBottom: 2,
  },
  detailsCard: {
    marginBottom: 16,
  },
  detailRow: {
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  deliveryPersonCard: {
    marginBottom: 16,
  },
  deliveryPersonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deliveryPersonDetails: {
    flex: 1,
  },
  deliveryPersonName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  deliveryPersonPhone: {
    fontSize: 14,
  },
  statusCard: {
    marginBottom: 16,
  },
  statusButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    minWidth: 80,
  },
  statusButtonText: {
    fontSize: 14,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});