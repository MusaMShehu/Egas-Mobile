// app/(admin)/subscriptions/index.jsx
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
import { useQuery } from '@tanstack/react-query';
import { adminAPI } from '../../../api/endpoints';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/formatting';

const STATUS_FILTERS = ['all', 'active', 'paused', 'cancelled', 'expired'];

export default function SubscriptionManagement() {
  const router = useRouter();
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState(null);
  const [page, setPage] = useState(1);
  const [textInputValue, setTextInputValue] = useState('');

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['admin-subscriptions', page, search, statusFilter],
    queryFn: () => adminAPI.getSubscriptions({
      page,
      limit: 20,
      search: search || undefined,
      status: statusFilter,
    }).then(res => res.data),
  });

  const subscriptions = data?.data || [];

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

  const renderSubscription = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/(admin)/subscriptions/${item._id}`)}>
      <Card style={styles.subscriptionCard}>
        <View style={styles.cardHeader}>
          <View style={styles.cardHeaderLeft}>
            <Text style={[styles.planName, { color: colors.text }]}>{item.planName}</Text>
            <Text style={[styles.planDetails, { color: colors.textSecondary }]}>
              {item.size} - {item.frequency}
            </Text>
          </View>
          <StatusBadge status={item.status} size="sm" />
        </View>
        
        <Text style={[styles.planPrice, { color: colors.primary }]}>
          {formatCurrency(item.price)}
        </Text>
        
        <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
          <View>
            <Text style={[styles.dateRange, { color: colors.gray[400] }]}>
              {formatDate(item.startDate)} → {formatDate(item.endDate)}
            </Text>
            <Text style={[styles.paymentStatus, { marginTop: 4 }]}>
              <StatusBadge status={item.paymentStatus} size="sm" />
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Subscriptions Management</Text>
        
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.gray[400]} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search subscriptions..."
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
        data={subscriptions}
        renderItem={renderSubscription}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={64} color={colors.gray[400]} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No subscriptions found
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
  subscriptionCard: {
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
  planName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planDetails: {
    fontSize: 13,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
  },
  dateRange: {
    fontSize: 11,
  },
  paymentStatus: {
    marginTop: 4,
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