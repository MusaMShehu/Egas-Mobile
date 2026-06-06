// app/(admin)/orders/index.jsx
import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useAdminOrders } from '../../../hooks/useAdmin';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/formatting';

const STATUS_FILTERS = ['all', 'processing', 'in-transit', 'delivered', 'cancelled'];

export default function OrderManagement() {
  const router = useRouter();
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState(null);
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useAdminOrders({
    page,
    limit: 20,
    search: search || undefined,
    status: statusFilter,
  });

  const orders = data?.data || [];

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    if (data?.pagination?.hasNext) {
      setPage(prev => prev + 1);
    }
  };

  if (isLoading && page === 1) return <LoadingIndicator fullScreen />;

  const FilterChip = ({ status, label }) => {
    const isActive = (status === 'all' && !statusFilter) || status === statusFilter;
    return (
      <TouchableOpacity
        onPress={() => setStatusFilter(status === 'all' ? null : status)}
        style={[
          styles.filterChip,
          {
            backgroundColor: isActive ? colors.primary : colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text
          style={[
            styles.filterChipText,
            { color: isActive ? '#fff' : colors.textSecondary },
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderOrder = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/(admin)/orders/${item._id}`)}>
      <Card style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <Text style={[styles.orderId, { color: colors.text }]}>#{item.orderId}</Text>
            <Text style={[styles.orderCustomer, { color: colors.textSecondary }]}>
              {item.user?.firstName} {item.user?.lastName}
            </Text>
            <Text style={[styles.orderTotal, { color: colors.primary }]}>
              {formatCurrency(item.totalAmount)}
            </Text>
          </View>
          <View style={styles.orderStatuses}>
            <StatusBadge status={item.orderStatus} size="sm" />
            <StatusBadge status={item.paymentStatus} size="sm" />
          </View>
        </View>
        <View style={[styles.orderFooter, { borderTopColor: colors.border }]}>
          <Text style={[styles.orderDate, { color: colors.gray[400] }]}>
            {formatDate(item.createdAt)}
          </Text>
          <Text style={[styles.orderPayment, { color: colors.gray[400], textTransform: 'capitalize' }]}>
            {item.paymentMethod}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Orders Management</Text>
        
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.gray[400]} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search by order ID..."
            placeholderTextColor={colors.gray[400]}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={20} color={colors.gray[400]} />
            </TouchableOpacity>
          )}
        </View>

        {/* Status Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
          {STATUS_FILTERS.map(status => (
            <FilterChip
              key={status}
              status={status}
              label={status === 'all' ? 'All' : status}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={64} color={colors.gray[400]} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No orders found
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  filtersScroll: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  orderCard: {
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  orderCustomer: {
    fontSize: 13,
    marginBottom: 4,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '600',
  },
  orderStatuses: {
    alignItems: 'flex-end',
    gap: 4,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
  },
  orderDate: {
    fontSize: 11,
  },
  orderPayment: {
    fontSize: 11,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    marginTop: 12,
  },
});