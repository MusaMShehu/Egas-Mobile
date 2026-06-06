// app/(tabs)/orders/index.jsx
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useOrders } from '../../../hooks/useOrders';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import EmptyState from '../../../components/common/EmptyState';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/formatting';

export default function Orders() {
  const router = useRouter();
  const { colors } = useTheme();
  const { data: orders, isLoading, refetch } = useOrders();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading) return <LoadingIndicator fullScreen />;

  const renderOrder = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/(tabs)/orders/${item._id}`)}>
      <Card style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={[styles.orderId, { color: colors.text }]}>#{item.orderId}</Text>
          <StatusBadge status={item.orderStatus} size="sm" />
        </View>
        
        <View style={styles.orderDetails}>
          <Text style={[styles.orderItems, { color: colors.textSecondary }]}>
            {item.products?.length || 0} item(s)
          </Text>
          <Text style={[styles.orderTotal, { color: colors.primary }]}>
            {formatCurrency(item.totalAmount)}
          </Text>
        </View>
        
        <View style={[styles.orderFooter, { borderTopColor: colors.border }]}>
          <Text style={[styles.orderDate, { color: colors.gray[400] }]}>
            {formatDate(item.createdAt)}
          </Text>
          <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={orders}
      renderItem={renderOrder}
      keyExtractor={item => item._id}
      contentContainerStyle={styles.listContent}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
      }
      ListEmptyComponent={
        <EmptyState
          icon="receipt-outline"
          title="No orders yet"
          message="Your orders will appear here"
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: 12,
    flexGrow: 1,
  },
  orderCard: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderItems: {
    fontSize: 14,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
  },
  orderDate: {
    fontSize: 12,
  },
});