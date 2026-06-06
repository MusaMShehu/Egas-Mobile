// app/(tabs)/subscriptions/plans/index.jsx
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../../contexts/ThemeContext';
import { useSubscriptionPlans } from '../../../../hooks/useSubscriptionPlans';
import Card from '../../../../components/common/Card';
import LoadingIndicator from '../../../../components/common/LoadingIndicator';
import EmptyState from '../../../../components/common/EmptyState';
import { formatCurrency } from '../../../../utils/formatting';
import Header from '../../../../components/common/Header';

export default function SubscriptionPlans() {
  const router = useRouter();
  const { colors } = useTheme();
  const { data: plans, isLoading, refetch } = useSubscriptionPlans();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedType, setSelectedType] = useState('all');

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const planTypes = [
    { id: 'all', label: 'All', icon: 'grid-outline' },
    { id: 'preset', label: 'Preset', icon: 'options-outline' },
    { id: 'custom', label: 'Custom', icon: 'construct-outline' },
    { id: 'one-time', label: 'One-Time', icon: 'flash-outline' },
    { id: 'emergency', label: 'Emergency', icon: 'alert-circle-outline' },
  ];

  const filteredPlans = selectedType === 'all' 
    ? plans 
    : plans?.filter(plan => plan.type === selectedType);

  if (isLoading) return <LoadingIndicator fullScreen message="Loading plans..." />;

  const renderPlan = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/subscriptions/plans/${item._id}`)}>
      <Card style={styles.planCard}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={[styles.planName, { color: colors.text }]}>{item.name}</Text>
            <Text style={[styles.planType, { color: colors.primary, textTransform: 'capitalize' }]}>
              {item.type}
            </Text>
          </View>
          {item.isPopular && (
            <View style={[styles.popularBadge, { backgroundColor: colors.warning + '15' }]}>
              <Ionicons name="flame-outline" size={14} color={colors.warning} />
              <Text style={[styles.popularText, { color: colors.warning }]}>Popular</Text>
            </View>
          )}
        </View>

        <Text style={[styles.planDescription, { color: colors.textSecondary }]} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.priceContainer}>
          <Text style={[styles.priceValue, { color: colors.primary }]}>
            {formatCurrency(item.basePrice)}
          </Text>
          <Text style={[styles.priceUnit, { color: colors.textSecondary }]}>
            / {item.baseSize}
          </Text>
        </View>

        <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
          <View style={styles.featureIcons}>
            <Ionicons name="cube-outline" size={16} color={colors.gray[500]} />
            <Text style={[styles.featureText, { color: colors.textSecondary }]}>
              {item.baseSize}
            </Text>
            <Ionicons name="time-outline" size={16} color={colors.gray[500]} />
            <Text style={[styles.featureText, { color: colors.textSecondary }]}>
              {item.type === 'one-time' ? 'One-time' : 'Subscription'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Subscription Plans" showBack={true} />
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Order for Gas Refill or Subscribe to Uninterupted Gas Supply</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Choose the perfect plan for your gas needs
        </Text>
      </View>

      {/* Plan Type Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        {planTypes.map(type => (
          <TouchableOpacity
            key={type.id}
            onPress={() => setSelectedType(type.id)}
            style={[
              styles.filterChip,
              {
                backgroundColor: selectedType === type.id ? colors.primary : colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons 
              name={type.icon} 
              size={16} 
              color={selectedType === type.id ? '#fff' : colors.textSecondary} 
            />
            <Text
              style={[
                styles.filterText,
                { color: selectedType === type.id ? '#fff' : colors.textSecondary },
              ]}
            >
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredPlans}
        renderItem={renderPlan}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        ListEmptyComponent={
          <EmptyState
            icon="list-outline"
            title="No plans available"
            message="Please check back later for available subscription plans"
          />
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
    textAlign: "center"
  },
  headerSubtitle: {
    fontSize: 14,
    textAlign: "center"
  },
  filtersContainer: {
    maxHeight: 40,
    minHeight: 40,
    marginVertical: 12,
  },
  filtersContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  planCard: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  planType: {
    fontSize: 12,
    fontWeight: '500',
  },
  popularBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularText: {
    fontSize: 10,
    fontWeight: '600',
  },
  planDescription: {
    fontSize: 13,
    marginBottom: 12,
    lineHeight: 18,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  priceValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  priceUnit: {
    fontSize: 14,
    marginLeft: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
  },
  featureIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featureText: {
    fontSize: 12,
    marginRight: 8,
  },
});