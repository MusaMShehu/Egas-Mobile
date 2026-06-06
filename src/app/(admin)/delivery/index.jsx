// app/(admin)/delivery/index.jsx
import { useState } from 'react';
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
import { useQuery } from '@tanstack/react-query';
import { adminAPI } from '../../../api/endpoints';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatDate } from '../../../utils/formatting';

const STATUS_FILTERS = ['all', 'pending', 'assigned', 'in-transit', 'delivered'];

export default function DeliveriesManagement() {
  const router = useRouter();
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState(null);
  const [page, setPage] = useState(1);
  const [textInputValue, setTextInputValue] = useState('');

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['admin-deliveries', page, search, statusFilter],
    queryFn: () => adminAPI.getDeliveries({
      page,
      limit: 20,
      search: search || undefined,
      status: statusFilter,
    }).then(res => res.data),
  });

  const deliveries = data?.data || [];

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

  const renderDelivery = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/(admin)/delivery/${item._id}`)}>
      <Card style={styles.deliveryCard}>
        <View style={styles.cardHeader}>
          <View style={styles.cardHeaderLeft}>
            <Text style={[styles.customerName, { color: colors.text }]}>
              {item.customerName || 'Unknown Customer'}
            </Text>
            <Text style={[styles.customerPhone, { color: colors.textSecondary }]}>
              Phone: {item.customerPhone || 'N/A'}
            </Text>
            <Text style={[styles.address, { color: colors.textSecondary }]} numberOfLines={1}>
              {item.address || 'No address'}
            </Text>
          </View>
          <StatusBadge status={item.status} size="sm" />
        </View>
        
        <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
          <Text style={[styles.deliveryDate, { color: colors.gray[400] }]}>
            <Ionicons name="calendar-outline" size={12} color={colors.gray[400]} />{' '}
            {formatDate(item.deliveryDate)}
          </Text>
          <Text style={[styles.planName, { color: colors.primary }]}>
            {item.planDetails?.planName || 'Delivery'}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Deliveries Management</Text>
        
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.gray[400]} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search by customer name or address..."
            placeholderTextColor={colors.gray[400]}
            value={textInputValue}
            onChangeText={(text) => {
              setTextInputValue(text);
              setSearch(text);
              setPage(1);
            }}
          />
          {textInputValue.length > 0 && (
            <TouchableOpacity onPress={() => {
              setTextInputValue('');
              setSearch('');
            }}>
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
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="bicycle-outline" size={64} color={colors.gray[400]} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No deliveries found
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
  deliveryCard: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 13,
    marginBottom: 2,
  },
  address: {
    fontSize: 13,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
  },
  deliveryDate: {
    fontSize: 12,
  },
  planName: {
    fontSize: 12,
    fontWeight: '500',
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