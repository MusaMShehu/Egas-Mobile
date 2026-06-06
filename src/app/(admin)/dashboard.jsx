// app/(admin)/dashboard.jsx
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity } from 'react-native';
import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { adminAPI } from '../../api/endpoints';
import Card from '../../components/common/Card';
import LoadingIndicator from '../../components/common/LoadingIndicator';

export default function AdminDashboard() {
  const router = useRouter();
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => {
      const [usersRes, ordersRes, subsRes] = await Promise.all([
        adminAPI.getUsers({ limit: 1 }),
        adminAPI.getOrders({ limit: 1 }),
        adminAPI.getSubscriptions({ limit: 1 }),
      ]);
      return {
        users: usersRes.data?.total || usersRes.data?.count || usersRes.data?.data?.length || 0,
        orders: ordersRes.data?.total || ordersRes.data?.count || ordersRes.data?.data?.length || 0,
        subscriptions: subsRes.data?.total || subsRes.data?.count || subsRes.data?.data?.length || 0,
      };
    },
  });

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const stats = [
    {
      id: 'users',
      title: 'Total Users',
      value: data?.users || 0,
      icon: 'people-outline',
      color: '#3B82F6',
      bgColor: '#3B82F6',
      route: '/(admin)/users',
    },
    {
      id: 'orders',
      title: 'Total Orders',
      value: data?.orders || 0,
      icon: 'cart-outline',
      color: '#10B981',
      bgColor: '#10B981',
      route: '/(admin)/orders',
    },
    {
      id: 'subscriptions',
      title: 'Subscriptions',
      value: data?.subscriptions || 0,
      icon: 'calendar-outline',
      color: '#8B5CF6',
      bgColor: '#8B5CF6',
      route: '/(admin)/subscriptions',
    },
    {
      id: 'revenue',
      title: 'Revenue',
      value: '₦0',
      icon: 'trending-up-outline',
      color: '#F59E0B',
      bgColor: '#F59E0B',
      route: null,
    },
  ];

  const quickActions = [
    {
      id: 'users',
      title: 'Manage Users',
      description: 'View and manage all user accounts',
      icon: 'people-outline',
      color: colors.primary,
      route: '/(admin)/users',
    },
    {
      id: 'orders',
      title: 'View Orders',
      description: 'Track and manage customer orders',
      icon: 'cart-outline',
      color: '#3B82F6',
      route: '/(admin)/orders',
    },
    {
      id: 'subscriptions',
      title: 'Subscriptions',
      description: 'Monitor active subscriptions',
      icon: 'calendar-outline',
      color: '#8B5CF6',
      route: '/(admin)/subscriptions',
    },
    {
      id: 'products',
      title: 'Products',
      description: 'Manage product inventory',
      icon: 'cube-outline',
      color: '#10B981',
      route: '/(admin)/products',
    },
  ];

  if (isLoading) return <LoadingIndicator fullScreen message="Loading dashboard..." />;

  const StatCard = ({ stat }) => (
    <TouchableOpacity
      onPress={() => stat.route && router.push(stat.route)}
      style={[styles.statCard, { backgroundColor: colors.surface }]}
      activeOpacity={stat.route ? 0.7 : 1}
    >
      <View style={[styles.statIconContainer, { backgroundColor: stat.bgColor + '15' }]}>
        <Ionicons name={stat.icon} size={24} color={stat.bgColor} />
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
      <Text style={[styles.statTitle, { color: colors.textSecondary }]}>{stat.title}</Text>
    </TouchableOpacity>
  );

  const QuickActionCard = ({ action }) => (
    <TouchableOpacity
      onPress={() => router.push(action.route)}
      style={[styles.quickActionCard, { backgroundColor: action.color }]}
    >
      <Ionicons name={action.icon} size={28} color="#fff" />
      <Text style={styles.quickActionTitle}>{action.title}</Text>
      <Text style={styles.quickActionDescription}>{action.description}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Admin Dashboard</Text>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map(stat => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map(action => (
            <QuickActionCard key={action.id} action={action} />
          ))}
        </View>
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
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  quickActionsGrid: {
    gap: 12,
  },
  quickActionCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4,
  },
  quickActionDescription: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
});