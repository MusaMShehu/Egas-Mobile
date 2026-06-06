// app/(tabs)/orders/[id].jsx
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useOrder } from '../../../hooks/useOrders';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatCurrency, formatDate, formatDateTime } from '../../../utils/formatting';

export default function OrderDetail() {
  const { id } = useLocalSearchParams();
  const { colors } = useTheme();
  const { data: order, isLoading } = useOrder(id);

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!order) return <Text style={styles.notFound}>Order not found</Text>;

  const deliveryAddress = order.deliveryAddress || 
    `${order.address}, ${order.city}, ${order.state}`;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Order Header Card */}
        <Card style={styles.headerCard}>
          <View style={styles.orderHeader}>
            <View>
              <Text style={[styles.orderId, { color: colors.text }]}>#{order.orderId}</Text>
              <Text style={[styles.orderDate, { color: colors.textSecondary }]}>
                {formatDateTime(order.createdAt)}
              </Text>
            </View>
            <StatusBadge status={order.orderStatus} size="lg" />
          </View>
          <View style={styles.paymentRow}>
            <Text style={[styles.paymentLabel, { color: colors.textSecondary }]}>Payment Status</Text>
            <StatusBadge status={order.paymentStatus} size="sm" />
          </View>
        </Card>

        {/* Products Card */}
        <Card style={styles.productsCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Products</Text>
          {order.products?.map((item, index) => (
            <View key={index} style={[styles.productItem, { borderBottomColor: colors.border }]}>
              <View style={styles.productInfo}>
                <Text style={[styles.productName, { color: colors.text }]}>
                  {item.productName || item.name || 'Product'}
                </Text>
                <Text style={[styles.productQuantity, { color: colors.textSecondary }]}>
                  Qty: {item.quantity}
                </Text>
              </View>
              <Text style={[styles.productPrice, { color: colors.primary }]}>
                {formatCurrency((item.price || item.unitPrice) * item.quantity)}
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

        {/* Delivery Information Card */}
        <Card style={styles.deliveryCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Information</Text>
          
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={colors.gray[500]} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Address</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{deliveryAddress}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={colors.gray[500]} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Delivery Option</Text>
              <Text style={[styles.infoValue, { color: colors.text, textTransform: 'capitalize' }]}>
                {order.deliveryOption}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="card-outline" size={20} color={colors.gray[500]} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Payment Method</Text>
              <Text style={[styles.infoValue, { color: colors.text, textTransform: 'capitalize' }]}>
                {order.paymentMethod}
              </Text>
            </View>
          </View>
        </Card>

        {/* Order Timeline Card */}
        <Card style={styles.timelineCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Order Timeline</Text>
          
          <View style={styles.timelineItem}>
            <View style={[styles.timelineDot, { backgroundColor: colors.primary }]} />
            <View style={styles.timelineContent}>
              <Text style={[styles.timelineLabel, { color: colors.text }]}>Order Placed</Text>
              <Text style={[styles.timelineDate, { color: colors.textSecondary }]}>
                {formatDateTime(order.createdAt)}
              </Text>
            </View>
          </View>

          {order.paidAt && (
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: colors.success }]} />
              <View style={styles.timelineContent}>
                <Text style={[styles.timelineLabel, { color: colors.text }]}>Payment Confirmed</Text>
                <Text style={[styles.timelineDate, { color: colors.textSecondary }]}>
                  {formatDateTime(order.paidAt)}
                </Text>
              </View>
            </View>
          )}

          {order.orderStatus === 'delivered' && (
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: colors.success }]} />
              <View style={styles.timelineContent}>
                <Text style={[styles.timelineLabel, { color: colors.text }]}>Delivered</Text>
                <Text style={[styles.timelineDate, { color: colors.textSecondary }]}>
                  {formatDateTime(order.deliveredAt || order.updatedAt)}
                </Text>
              </View>
            </View>
          )}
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
    padding: 20,
    textAlign: 'center',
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
    fontSize: 18,
    fontWeight: 'bold',
  },
  orderDate: {
    fontSize: 12,
    marginTop: 4,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
  },
  productsCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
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
    marginBottom: 4,
  },
  productQuantity: {
    fontSize: 12,
  },
  productPrice: {
    fontSize: 16,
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
    fontSize: 22,
    fontWeight: 'bold',
  },
  deliveryCard: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  timelineCard: {
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 4,
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  timelineDate: {
    fontSize: 12,
  },
});