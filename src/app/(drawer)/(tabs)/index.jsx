import { View, Text, ScrollView, RefreshControl, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useDashboard } from '../../../hooks/useDashboard';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import Header from '../../../components/common/Header';
import { formatCurrency, formatDate } from '../../../utils/formatting';

export default function Dashboard() {
  const router = useRouter();
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const { data, isLoading, error, refetch } = useDashboard();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading) return <LoadingIndicator fullScreen message="Loading dashboard..." />;

  const stats = [
    {
      id: 'wallet',
      title: 'Wallet Balance',
      value: formatCurrency(data?.walletBalance || 0),
      icon: 'wallet-outline',
      color: '#3B82F6',
      bgColor: '#3B82F6',
    },
    {
      id: 'spent',
      title: 'This Month Spending',
      value: formatCurrency(data?.thisMonthSpent || 0),
      icon: 'trending-up-outline',
      color: '#8B5CF6',
      bgColor: '#8B5CF6',
    },
    {
      id: 'pending',
      title: 'Pending Deliveries',
      value: data?.pendingDeliveryCount || 0,
      icon: 'time-outline',
      color: '#F59E0B',
      bgColor: '#F59E0B',
    },
    {
      id: 'subscriptions',
      title: 'Subscriptions',
      value: data?.subscriptionCount || 0,
      icon: 'calendar-outline',
      color: '#10B981',
      bgColor: '#10B981',
    },
  ];

  const StatCard = ({ stat }) => (
    <Card style={styles.statCard}>
      <View style={[styles.statIconContainer, { backgroundColor: stat.bgColor + '15' }]}>
        <Ionicons name={stat.icon} size={22} color={stat.bgColor} />
      </View>
      <Text style={[styles.statTitle, { color: colors.textSecondary }]}>{stat.title}</Text>
      <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
    </Card>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      showsVerticalScrollIndicator={false}
    >
      <Header title="Dashboard" showBack={false} showMenu={true} rightComponent={
                <TouchableOpacity
                  onPress={() => router.push("/notifications")}>
                  <Ionicons name="notifications-outline" size={24} color={colors.warning} />
                </TouchableOpacity>
              } />

      {/* Company Header with Logo */}
      <View style={[styles.companyHeader, { backgroundColor: colors.primary }]}>
        <View style={styles.companyInfo}>
          <View style={styles.companyTextContainer}>
            <Text style={styles.companyName}>e-GAS</Text>
            <Text style={styles.companySlogan}>Reliable LPG Gas Delivery, At Your Doorstep</Text>
          </View>
        </View>
      </View>

      {/* Hero Section with Welcome and Image */}
      <View style={[styles.heroSection, { backgroundColor: colors.primary }]}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome</Text>
          <Text style={styles.userName}>{data?.user?.firstName || 'Valued Customer'}! 👋</Text>
          <Text style={styles.welcomeSubtext}>Ready for your next gas delivery?</Text>
        </View>
        
        {/* Hero Image */}
        <View style={styles.heroImageContainer}>
          <Image 
            source={require('../../../../assets/egas-banner.png')} 
            style={styles.heroImage}
            defaultSource={require('../../../../assets/egas-banner.png')}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.content}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map(stat => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </View>

        {/* Next Delivery */}
        {data?.nextDeliveryDate && (
          <TouchableOpacity 
            style={[styles.nextDeliveryCard, { backgroundColor: colors.surface }]}
            onPress={() => router.push('/(tabs)/delivery')}
          >
            <View style={styles.nextDeliveryContent}>
              <View style={[styles.nextDeliveryIcon, { backgroundColor: colors.primary + '15' }]}>
                <Ionicons name="time-outline" size={24} color={colors.primary} />
              </View>
              <View style={styles.nextDeliveryInfo}>
                <Text style={[styles.nextDeliveryLabel, { color: colors.textSecondary }]}>
                  Next Delivery
                </Text>
                <Text style={[styles.nextDeliveryDate, { color: colors.text }]}>
                  {formatDate(data.nextDeliveryDate)}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.gray[400]} />
            </View>
          </TouchableOpacity>
        )}

        {/* Active Subscriptions */}
        {data?.activeSubscriptions?.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Subscriptions</Text>
              <TouchableOpacity onPress={() => router.push('/subscriptions')}>
                <Text style={[styles.sectionLink, { color: colors.primary }]}>View All</Text>
              </TouchableOpacity>
            </View>
            {data.activeSubscriptions.slice(0, 3).map((sub, index) => (
              <TouchableOpacity 
                key={index}
                onPress={() => router.push(`/subscriptions/${sub._id}`)}
              >
                <Card style={styles.subscriptionCard}>
                  <View style={styles.subscriptionHeader}>
                    <View>
                      <Text style={[styles.subscriptionName, { color: colors.text }]}>{sub.name}</Text>
                      <Text style={[styles.subscriptionFrequency, { color: colors.textSecondary }]}>
                        {sub.deliveryFrequency}
                      </Text>
                    </View>
                    <StatusBadge status={sub.status} size="sm" />
                  </View>
                  {sub.nextDeliveryDate && (
                    <Text style={[styles.subscriptionNext, { color: colors.gray[400] }]}>
                      Next: {formatDate(sub.nextDeliveryDate)}
                    </Text>
                  )}
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Recent Activities */}
        {data?.recentActivities?.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activities</Text>
            {data.recentActivities.slice(0, 5).map((activity, index) => (
              <Card key={index} style={styles.activityCard}>
                <View style={styles.activityHeader}>
                  <View style={styles.activityInfo}>
                    <Text style={[styles.activityTitle, { color: colors.text }]}>
                      {activity.title}
                    </Text>
                    <Text style={[styles.activityDate, { color: colors.gray[400] }]}>
                      {formatDate(activity.createdAt)}
                    </Text>
                  </View>
                  <View style={styles.activityRight}>
                    {activity.amount && (
                      <Text style={[styles.activityAmount, { color: colors.primary }]}>
                        {formatCurrency(activity.amount)}
                      </Text>
                    )}
                    <StatusBadge status={activity.status} size="sm" />
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              onPress={() => router.push('/subscriptions/plans')}
              style={[styles.quickAction, { backgroundColor: '#8B5CF6' }]}
            >
              <Ionicons name="calendar-outline" size={24} color="#fff" />
              <Text style={styles.quickActionText}>Subscribe</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/wallet/top-up')}
              style={[styles.quickAction, { backgroundColor: '#3B82F6' }]}
            >
              <Ionicons name="wallet-outline" size={24} color="#fff" />
              <Text style={styles.quickActionText}>Top Up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/support/create')}
              style={[styles.quickAction, { backgroundColor: '#10B981' }]}
            >
              <Ionicons name="headset-outline" size={24} color="#fff" />
              <Text style={styles.quickActionText}>Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  companyHeader: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  companyTextContainer: {
    flex: 1,
  },
  companyName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#23dee8',
    marginBottom: 2,
    textAlign: "center",
  },
  companySlogan: {
    fontSize: 14,
    textAlign: "center",
    color: 'rgba(255,255,255,0.8)',
  },
  heroSection: {
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  welcomeContainer: {
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  heroImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // marginTop: 10,
  },
  heroImage: {
    width: '112%',
    height: 140,
    resizeMode: 'contain',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    width: '48%',
    marginBottom: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  nextDeliveryCard: {
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
  },
  nextDeliveryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextDeliveryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  nextDeliveryInfo: {
    flex: 1,
  },
  nextDeliveryLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  nextDeliveryDate: {
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionLink: {
    fontSize: 14,
    fontWeight: '500',
  },
  subscriptionCard: {
    marginBottom: 8,
    padding: 12,
  },
  subscriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  subscriptionName: {
    fontSize: 14,
    fontWeight: '600',
  },
  subscriptionFrequency: {
    fontSize: 12,
    marginTop: 2,
  },
  subscriptionNext: {
    fontSize: 11,
  },
  activityCard: {
    marginBottom: 8,
    padding: 12,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  activityDate: {
    fontSize: 11,
  },
  activityRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  activityAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  quickAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
  },
  quickActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});