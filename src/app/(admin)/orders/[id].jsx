// app/(admin)/orders/[id].jsx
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
import { formatCurrency, formatDateTime } from '../../../utils/formatting';

const ORDER_STATUSES = ['processing', 'in-transit', 'delivered', 'cancelled'];

export default function AdminOrderDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const { data: order, isLoading } = useQuery({
    queryKey: ['admin-order', id],
    queryFn: () => adminAPI.getOrder(id).then(res => res.data.data),
    enabled: !!id,
  });

  const updateOrder = useMutation({
    mutationFn: ({ id, data }) => adminAPI.updateOrder(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-order', id] });
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      showToast('Order updated successfully', 'success');
    },
  });

  const deleteOrder = useMutation({
    mutationFn: (id) => adminAPI.deleteOrder(id),
    onSuccess: () => {
      showToast('Order deleted', 'success');
      router.back();
    },
  });

  const handleStatusChange = (newStatus) => {
    Alert.alert(
      'Update Order Status',
      `Change status to ${newStatus}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: () => updateOrder.mutate({ id, data: { orderStatus: newStatus } }),
        },
      ]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Order',
      'This action cannot be undone. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteOrder.mutate(id) },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!order) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Order not found</Text>
    </View>
  );

  const StatusButton = ({ status, label }) => (
    <TouchableOpacity
      onPress={() => handleStatusChange(status)}
      style={[
        styles.statusButton,
        {
          backgroundColor: order.orderStatus === status ? colors.primary : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.statusButtonText,
          { color: order.orderStatus === status ? '#fff' : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Order Header */}
        <Card style={styles.headerCard}>
          <View style={styles.orderHeader}>
            <Text style={[styles.orderId, { color: colors.text }]}>#{order.orderId}</Text>
            <StatusBadge status={order.orderStatus} size="lg" />
          </View>
          <View style={styles.paymentRow}>
            <Text style={[styles.paymentLabel, { color: colors.textSecondary }]}>Payment Status</Text>
            <StatusBadge status={order.paymentStatus} size="sm" />
          </View>
          <Text style={[styles.orderDate, { color: colors.textSecondary }]}>
            {formatDateTime(order.createdAt)}
          </Text>
        </Card>

        {/* Customer Information */}
        <Card style={styles.infoCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Customer Information</Text>
          <Text style={[styles.customerName, { color: colors.text }]}>
            {order.user?.firstName} {order.user?.lastName}
          </Text>
          <Text style={[styles.customerDetail, { color: colors.textSecondary }]}>
            {order.user?.email}
          </Text>
          <Text style={[styles.customerDetail, { color: colors.textSecondary }]}>
            {order.user?.phone}
          </Text>
        </Card>

        {/* Order Details */}
        <Card style={styles.infoCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Order Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Delivery Address</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{order.deliveryAddress}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Delivery Option</Text>
            <Text style={[styles.detailValue, { color: colors.text, textTransform: 'capitalize' }]}>
              {order.deliveryOption}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Payment Method</Text>
            <Text style={[styles.detailValue, { color: colors.text, textTransform: 'capitalize' }]}>
              {order.paymentMethod}
            </Text>
          </View>
        </Card>

        {/* Products */}
        <Card style={styles.productsCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Products</Text>
          {order.products?.map((product, index) => (
            <View key={index} style={[styles.productItem, { borderBottomColor: colors.border }]}>
              <View style={styles.productInfo}>
                <Text style={[styles.productName, { color: colors.text }]}>
                  {product.productName || 'Product'}
                </Text>
                <Text style={[styles.productQuantity, { color: colors.textSecondary }]}>
                  Qty: {product.quantity}
                </Text>
              </View>
              <Text style={[styles.productPrice, { color: colors.primary }]}>
                {formatCurrency(product.price * product.quantity)}
              </Text>
            </View>
          ))}
          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
            <Text style={[styles.totalAmount, { color: colors.primary }]}>
              {formatCurrency(order.totalAmount)}
            </Text>
          </View>
        </Card>

        {/* Update Status */}
        <Card style={styles.statusCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Update Status</Text>
          <View style={styles.statusButtons}>
            {ORDER_STATUSES.map(status => (
              <StatusButton key={status} status={status} label={status} />
            ))}
          </View>
        </Card>

        {/* Delete Button */}
        <Button
          title="Delete Order"
          variant="danger"
          onPress={handleDelete}
          fullWidth
          style={styles.deleteButton}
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentLabel: {
    fontSize: 14,
  },
  orderDate: {
    fontSize: 12,
  },
  infoCard: {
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
  productsCard: {
    marginBottom: 16,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  productQuantity: {
    fontSize: 12,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginTop: 8,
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
  statusCard: {
    marginBottom: 16,
  },
  statusButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    minWidth: 100,
    alignItems: 'center',
  },
  statusButtonText: {
    fontSize: 14,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  deleteButton: {
    marginTop: 8,
  },
});