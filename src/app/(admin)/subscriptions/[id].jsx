// app/(admin)/subscriptions/[id].jsx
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
import { formatCurrency, formatDate } from '../../../utils/formatting';

const SUBSCRIPTION_STATUSES = ['active', 'paused', 'cancelled', 'expired'];

export default function AdminSubscriptionDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const { data: subscription, isLoading } = useQuery({
    queryKey: ['admin-subscription', id],
    queryFn: () => adminAPI.getSubscription(id).then(res => res.data.data),
    enabled: !!id,
  });

  const updateSubscription = useMutation({
    mutationFn: ({ id, data }) => adminAPI.updateSubscription(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-subscription', id] });
      queryClient.invalidateQueries({ queryKey: ['admin-subscriptions'] });
      showToast('Subscription updated', 'success');
    },
  });

  const handleStatusChange = (newStatus) => {
    Alert.alert(
      'Update Status',
      `Change subscription status to ${newStatus}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: () => updateSubscription.mutate({ id, data: { status: newStatus } }),
        },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!subscription) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Subscription not found</Text>
    </View>
  );

  const StatusButton = ({ status, label }) => (
    <TouchableOpacity
      onPress={() => handleStatusChange(status)}
      style={[
        styles.statusButton,
        {
          backgroundColor: subscription.status === status ? colors.primary : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.statusButtonText,
          { color: subscription.status === status ? '#fff' : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Plan Card */}
        <Card style={styles.planCard}>
          <View style={styles.planHeader}>
            <View>
              <Text style={[styles.planName, { color: colors.text }]}>{subscription.planName}</Text>
              <Text style={[styles.planDetails, { color: colors.textSecondary }]}>
                {subscription.size} - {subscription.frequency}
              </Text>
            </View>
            <StatusBadge status={subscription.status} size="lg" />
          </View>
          <Text style={[styles.planPrice, { color: colors.primary }]}>
            {formatCurrency(subscription.price)}
          </Text>
          <Text style={[styles.planPeriod, { color: colors.textSecondary }]}>
            per {subscription.frequency?.toLowerCase()}
          </Text>
        </Card>

        {/* Customer Info */}
        <Card style={styles.customerCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Customer Information</Text>
          <Text style={[styles.customerName, { color: colors.text }]}>
            {subscription.user?.firstName} {subscription.user?.lastName}
          </Text>
          <Text style={[styles.customerDetail, { color: colors.textSecondary }]}>
            {subscription.user?.email}
          </Text>
          <Text style={[styles.customerDetail, { color: colors.textSecondary }]}>
            {subscription.user?.phone}
          </Text>
        </Card>

        {/* Subscription Details */}
        <Card style={styles.detailsCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Subscription Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Period</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {subscription.subscriptionPeriod} month(s)
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Start Date</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {formatDate(subscription.startDate)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>End Date</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {formatDate(subscription.endDate)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Payment Status</Text>
            <StatusBadge status={subscription.paymentStatus} size="sm" />
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Payment Method</Text>
            <Text style={[styles.detailValue, { color: colors.text, textTransform: 'capitalize' }]}>
              {subscription.paymentMethod}
            </Text>
          </View>
        </Card>

        {/* Delivery Schedule */}
        {subscription.deliverySchedule?.length > 0 && (
          <Card style={styles.scheduleCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Schedule</Text>
            {subscription.deliverySchedule.map((delivery, index) => (
              <View key={index} style={[styles.scheduleItem, { borderBottomColor: colors.border }]}>
                <View style={styles.scheduleDate}>
                  <Ionicons name="calendar-outline" size={16} color={colors.gray[500]} />
                  <Text style={[styles.scheduleDateText, { color: colors.text }]}>
                    {formatDate(delivery.date)}
                  </Text>
                </View>
                <StatusBadge status={delivery.status} size="sm" />
              </View>
            ))}
          </Card>
        )}

        {/* Update Status */}
        <Card style={styles.statusCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Update Status</Text>
          <View style={styles.statusButtons}>
            {SUBSCRIPTION_STATUSES.map(status => (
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
  planCard: {
    marginBottom: 16,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planDetails: {
    fontSize: 14,
  },
  planPrice: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planPeriod: {
    fontSize: 14,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  scheduleCard: {
    marginBottom: 16,
  },
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  scheduleDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scheduleDateText: {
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