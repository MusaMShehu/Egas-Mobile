// app/(tabs)/subscriptions/[id].jsx
import { View, Text, ScrollView, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { 
  useSubscription, 
  usePauseSubscription, 
  useResumeSubscription, 
  useCancelSubscription 
} from '../../../hooks/useSubscriptions';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import Button from '../../../components/common/Button';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/formatting';
import Header from '../../../components/common/Header';

export default function SubscriptionDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: sub, isLoading } = useSubscription(id);
  const pauseMutation = usePauseSubscription();
  const resumeMutation = useResumeSubscription();
  const cancelMutation = useCancelSubscription();

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!sub) return <Text style={styles.notFound}>Subscription not found</Text>;

  const handlePause = () => {
    Alert.alert(
      'Pause Subscription',
      'No deliveries will be made while paused. You can resume anytime.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Pause', 
          onPress: () => {
            pauseMutation.mutate(id, {
              onSuccess: () => showToast('Subscription paused', 'success'),
              onError: () => showToast('Failed to pause subscription', 'error'),
            });
          }
        },
      ]
    );
  };

  const handleResume = () => {
    Alert.alert(
      'Resume Subscription',
      'Your deliveries will resume normally.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Resume', 
          onPress: () => {
            resumeMutation.mutate(id, {
              onSuccess: () => showToast('Subscription resumed', 'success'),
              onError: () => showToast('Failed to resume subscription', 'error'),
            });
          }
        },
      ]
    );
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Subscription',
      'This action cannot be undone. You will no longer receive deliveries.',
      [
        { text: 'No, keep it', style: 'cancel' },
        { 
          text: 'Yes, Cancel', 
          style: 'destructive',
          onPress: () => {
            cancelMutation.mutate(id, {
              onSuccess: () => {
                showToast('Subscription cancelled', 'success');
                router.back();
              },
              onError: () => showToast('Failed to cancel subscription', 'error'),
            });
          }
        },
      ]
    );
  };

  const getStatusActions = () => {
    switch (sub.status) {
      case 'active':
        return (
          <Button
            title="Pause Subscription"
            onPress={handlePause}
            variant="warning"
            icon="pause-outline"
            fullWidth
            style={styles.actionButton}
          />
        );
      case 'paused':
        return (
          <Button
            title="Resume Subscription"
            onPress={handleResume}
            variant="primary"
            icon="play-outline"
            fullWidth
            style={styles.actionButton}
          />
        );
      default:
        return null;
    }
  };

  const canCancel = sub.status !== 'cancelled' && sub.status !== 'expired';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Subscription Details" showBack={true} />
      <View style={styles.content}>
        {/* Plan Card */}
        <Card style={styles.planCard}>
          <View style={styles.planHeader}>
            <View>
              <Text style={[styles.planName, { color: colors.text }]}>{sub.planName}</Text>
              <Text style={[styles.planDetails, { color: colors.textSecondary }]}>
                {sub.size} - {sub.frequency}
              </Text>
            </View>
            <StatusBadge status={sub.status} size="lg" />
          </View>
          <Text style={[styles.planPrice, { color: colors.primary }]}>
            {formatCurrency(sub.price)}
          </Text>
          <Text style={[styles.planPeriod, { color: colors.textSecondary }]}>
            per {sub.frequency?.toLowerCase()}
          </Text>
        </Card>

        {/* Details Card */}
        <Card style={styles.detailsCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Subscription Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Period</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {sub.subscriptionPeriod} month(s)
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Start Date</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {formatDate(sub.startDate)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>End Date</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {formatDate(sub.endDate)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Next Delivery</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {sub.nextDeliveryDate ? formatDate(sub.nextDeliveryDate) : 'Not scheduled'}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Payment Status</Text>
            <StatusBadge status={sub.paymentStatus} size="sm" />
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Payment Method</Text>
            <Text style={[styles.detailValue, { color: colors.text, textTransform: 'capitalize' }]}>
              {sub.paymentMethod}
            </Text>
          </View>
        </Card>

        {/* Delivery Schedule Card */}
        {sub.deliverySchedule?.length > 0 && (
          <Card style={styles.scheduleCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Schedule</Text>
            {sub.deliverySchedule.map((delivery, index) => (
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

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {getStatusActions()}
          {canCancel && (
            <Button
              title="Cancel Subscription"
              onPress={handleCancel}
              variant="danger"
              icon="trash-outline"
              fullWidth
              style={styles.actionButton}
              loading={cancelMutation.isPending}
            />
          )}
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
  notFound: {
    padding: 20,
    textAlign: 'center',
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
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planPeriod: {
    fontSize: 14,
  },
  detailsCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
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
  actionsContainer: {
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    marginBottom: 0,
  },
});