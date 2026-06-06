// // app/(tabs)/delivery/[id].jsx
// import { useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
//   Modal,
//   TextInput,
// } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../../contexts/ThemeContext';
// import { useToast } from '../../../../contexts/ToastContext';
// import { useDelivery, useConfirmDelivery } from '../../../../hooks/useDeliveries';
// import Card from '../../../../components/common/Card';
// import LoadingIndicator from '../../../../components/common/LoadingIndicator';
// import Button from '../../../../components/common/Button';
// import StatusBadge from '../../../../components/common/StatusBadge';
// import { formatDateTime } from '../../../../utils/formatting';
// import Header from '../../../../components/common/Header';

// export default function DeliveryDetailScreen() {
//   const { id } = useLocalSearchParams();
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [confirmNotes, setConfirmNotes] = useState('');

//   const { data: delivery, isLoading, refetch } = useDelivery(id);
//   const confirmDelivery = useConfirmDelivery();

//   const handleConfirmDelivery = async () => {
//     try {
//       await confirmDelivery.mutateAsync({ id, notes: confirmNotes });
//       showToast('Delivery confirmed successfully!', 'success');
//       setShowConfirmModal(false);
//       setConfirmNotes('');
//       refetch();
//     } catch (error) {
//       showToast(error.response?.data?.message || 'Failed to confirm delivery', 'error');
//     }
//   };

//   if (isLoading) return <LoadingIndicator fullScreen />;
//   if (!delivery) return (
//     <View style={[styles.notFound, { backgroundColor: colors.background }]}>
//       <Text style={[styles.notFoundText, { color: colors.text }]}>Delivery not found</Text>
//     </View>
//   );

//   const isDelivered = delivery.status === 'delivered';
//   const isConfirmed = delivery.customerConfirmation?.confirmed;
//   const needsConfirmation = isDelivered && !isConfirmed;

//   const TimelineItem = ({ label, date, isCompleted, isLast }) => (
//     <View style={[styles.timelineItem, !isLast && { borderBottomColor: colors.border }]}>
//       <View style={styles.timelineLeft}>
//         <View style={[styles.timelineDot, { backgroundColor: isCompleted ? colors.success : colors.gray[300] }]}>
//           {isCompleted && <Ionicons name="checkmark" size={12} color="#fff" />}
//         </View>
//         {!isLast && <View style={[styles.timelineLine, { backgroundColor: colors.gray[300] }]} />}
//       </View>
//       <View style={styles.timelineContent}>
//         <Text style={[styles.timelineLabel, { color: isCompleted ? colors.success : colors.textSecondary }]}>
//           {label}
//         </Text>
//         {date && (
//           <Text style={[styles.timelineDate, { color: colors.textSecondary }]}>
//             {formatDateTime(date)}
//           </Text>
//         )}
//       </View>
//     </View>
//   );

//   return (
//     <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Delivery Details" showBack={true} />
//       <View style={styles.content}>
//         {/* Header Card */}
//         <Card style={styles.headerCard}>
//           <View style={styles.headerRow}>
//             <Text style={[styles.deliveryId, { color: colors.primary }]}>
//               #{delivery._id?.slice(-8)}
//             </Text>
//             <StatusBadge status={delivery.status} size="lg" />
//           </View>
//           <Text style={[styles.planName, { color: colors.text }]}>
//             {delivery.planDetails?.planName || 'Gas Delivery'}
//           </Text>
//           <Text style={[styles.planSize, { color: colors.textSecondary }]}>
//             {delivery.planDetails?.size} - {delivery.planDetails?.frequency || 'One-time'}
//           </Text>
//         </Card>

//         {/* Delivery Info Card */}
//         <Card style={styles.infoCard}>
//           <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Information</Text>

//           <View style={styles.infoRow}>
//             <Ionicons name="calendar-outline" size={20} color={colors.gray[500]} />
//             <View style={styles.infoContent}>
//               <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Scheduled Date</Text>
//               <Text style={[styles.infoValue, { color: colors.text }]}>
//                 {formatDateTime(delivery.deliveryDate)}
//               </Text>
//             </View>
//           </View>

//           <View style={styles.infoRow}>
//             <Ionicons name="location-outline" size={20} color={colors.gray[500]} />
//             <View style={styles.infoContent}>
//               <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Delivery Address</Text>
//               <Text style={[styles.infoValue, { color: colors.text }]}>{delivery.address}</Text>
//             </View>
//           </View>

//           <View style={styles.infoRow}>
//             <Ionicons name="person-outline" size={20} color={colors.gray[500]} />
//             <View style={styles.infoContent}>
//               <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Customer</Text>
//               <Text style={[styles.infoValue, { color: colors.text }]}>{delivery.customerName}</Text>
//               <Text style={[styles.infoValue, { color: colors.textSecondary }]}>{delivery.customerPhone}</Text>
//             </View>
//           </View>
//         </Card>

//         {/* Timeline Card */}
//         <Card style={styles.timelineCard}>
//           <Text style={[styles.cardTitle, { color: colors.text }]}>Delivery Timeline</Text>

//           <TimelineItem
//             label="Order Created"
//             date={delivery.createdAt}
//             isCompleted={true}
//             isLast={false}
//           />

//           <TimelineItem
//             label="Scheduled"
//             date={delivery.scheduledDate}
//             isCompleted={true}
//             isLast={false}
//           />

//           <TimelineItem
//             label="Out for Delivery"
//             date={delivery.assignedAt}
//             isCompleted={delivery.status !== 'pending'}
//             isLast={false}
//           />

//           <TimelineItem
//             label="Delivered"
//             date={delivery.deliveredAt}
//             isCompleted={isDelivered}
//             isLast={true}
//           />
//         </Card>

//         {/* Confirmation Section */}
//         {needsConfirmation && (
//           <Card style={styles.confirmCard}>
//             <View style={styles.confirmHeader}>
//               <Ionicons name="checkmark-circle-outline" size={32} color={colors.success} />
//               <Text style={[styles.confirmTitle, { color: colors.text }]}>Confirm Delivery</Text>
//             </View>
//             <Text style={[styles.confirmMessage, { color: colors.textSecondary }]}>
//               Please confirm that you have received your gas delivery. This helps us track successful deliveries.
//             </Text>
//             <Button
//               title="Confirm Delivery"
//               onPress={() => setShowConfirmModal(true)}
//               fullWidth
//               style={styles.confirmButton}
//             />
//           </Card>
//         )}

//         {/* Confirmed Section */}
//         {isConfirmed && (
//           <Card style={styles.confirmedCard}>
//             <View style={styles.confirmedHeader}>
//               <Ionicons name="checkmark-circle" size={32} color={colors.success} />
//               <View>
//                 <Text style={[styles.confirmedTitle, { color: colors.text }]}>Delivery Confirmed</Text>
//                 <Text style={[styles.confirmedDate, { color: colors.textSecondary }]}>
//                   Confirmed on {formatDateTime(delivery.customerConfirmation?.confirmedAt)}
//                 </Text>
//               </View>
//             </View>
//             {delivery.customerConfirmation?.customerNotes && (
//               <Text style={[styles.confirmedNotes, { color: colors.textSecondary }]}>
//                 Notes: {delivery.customerConfirmation.customerNotes}
//               </Text>
//             )}
//           </Card>
//         )}
//       </View>

//       {/* Confirmation Modal */}
//       <Modal
//         visible={showConfirmModal}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setShowConfirmModal(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
//             <View style={styles.modalHeader}>
//               <Text style={[styles.modalTitle, { color: colors.text }]}>Confirm Delivery</Text>
//               <TouchableOpacity onPress={() => setShowConfirmModal(false)}>
//                 <Ionicons name="close" size={24} color={colors.gray[500]} />
//               </TouchableOpacity>
//             </View>

//             <Text style={[styles.modalMessage, { color: colors.textSecondary }]}>
//               Have you received your gas delivery in good condition?
//             </Text>

//             <TextInput
//               style={[
//                 styles.notesInput,
//                 {
//                   backgroundColor: colors.gray[100],
//                   borderColor: colors.border,
//                   color: colors.text,
//                 },
//               ]}
//               placeholder="Add any notes (optional)"
//               placeholderTextColor={colors.gray[400]}
//               value={confirmNotes}
//               onChangeText={setConfirmNotes}
//               multiline
//               numberOfLines={3}
//               textAlignVertical="top"
//             />

//             <View style={styles.modalButtons}>
//               <Button
//                 title="Cancel"
//                 variant="outline"
//                 onPress={() => setShowConfirmModal(false)}
//                 style={styles.modalButton}
//               />
//               <Button
//                 title="Confirm"
//                 onPress={handleConfirmDelivery}
//                 loading={confirmDelivery.isPending}
//                 style={styles.modalButton}
//               />
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     padding: 16,
//     paddingBottom: 40,
//   },
//   notFound: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   notFoundText: {
//     fontSize: 16,
//   },
//   headerCard: {
//     marginBottom: 16,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   deliveryId: {
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   planName: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   planSize: {
//     fontSize: 14,
//   },
//   infoCard: {
//     marginBottom: 16,
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//   },
//   infoRow: {
//     flexDirection: 'row',
//     marginBottom: 16,
//     gap: 12,
//   },
//   infoContent: {
//     flex: 1,
//   },
//   infoLabel: {
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   infoValue: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   timelineCard: {
//     marginBottom: 16,
//   },
//   timelineItem: {
//     flexDirection: 'row',
//     paddingBottom: 16,
//     marginBottom: 16,
//     borderBottomWidth: 1,
//   },
//   timelineLeft: {
//     alignItems: 'center',
//     marginRight: 16,
//   },
//   timelineDot: {
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   timelineLine: {
//     width: 2,
//     flex: 1,
//     marginTop: 4,
//   },
//   timelineContent: {
//     flex: 1,
//   },
//   timelineLabel: {
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   timelineDate: {
//     fontSize: 12,
//   },
//   confirmCard: {
//     marginBottom: 16,
//     alignItems: 'center',
//     padding: 20,
//   },
//   confirmHeader: {
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   confirmTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 8,
//   },
//   confirmMessage: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 16,
//   },
//   confirmButton: {
//     marginTop: 8,
//   },
//   confirmedCard: {
//     marginBottom: 16,
//   },
//   confirmedHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     marginBottom: 12,
//   },
//   confirmedTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   confirmedDate: {
//     fontSize: 12,
//   },
//   confirmedNotes: {
//     fontSize: 14,
//     marginTop: 8,
//     paddingTop: 8,
//     borderTopWidth: 1,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     width: '90%',
//     borderRadius: 16,
//     padding: 20,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   modalMessage: {
//     fontSize: 14,
//     marginBottom: 16,
//   },
//   notesInput: {
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 12,
//     minHeight: 80,
//     marginBottom: 16,
//   },
//   modalButtons: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   modalButton: {
//     flex: 1,
//   },
// });

// app/(tabs)/delivery/[id].jsx (Updated)
import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  RefreshControl,
} from "react-native";
import { useLocalSearchParams, useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../../contexts/ThemeContext";
import { useToast } from "../../../../contexts/ToastContext";
import {
  useDelivery,
  useConfirmDelivery,
  useSyncDelivery,
  useDeliveryPauseHistory,
} from "../../../../hooks/useDeliveries";
import Card from "../../../../components/common/Card";
import LoadingIndicator from "../../../../components/common/LoadingIndicator";
import Button from "../../../../components/common/Button";
import StatusBadge from "../../../../components/common/StatusBadge";
import { formatDateTime } from "../../../../utils/formatting";
import Header from "../../../../components/common/Header";

export default function DeliveryDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmNotes, setConfirmNotes] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const { data: delivery, isLoading, refetch } = useDelivery(id);
  const { data: pauseHistory } = useDeliveryPauseHistory(id);
  const confirmDelivery = useConfirmDelivery();
  const { mutate: syncDelivery, isPending: isSyncing } = useSyncDelivery();

  // Auto-sync when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      if (id) {
        syncDelivery(id, {
          onError: (error) => {
            console.error("Auto-sync failed:", error);
          },
        });
      }
    }, [id]),
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    // Sync after refresh to ensure latest status
    syncDelivery(id, {
      onComplete: () => setRefreshing(false),
    });
  }, [id, refetch, syncDelivery]);

  const handleManualSync = () => {
    syncDelivery(id, {
      onSuccess: (result) => {
        showToast(result.data.message || "Delivery status synced", "success");
        refetch();
      },
      onError: (error) => {
        showToast(error.response?.data?.message || "Sync failed", "error");
      },
    });
  };

  const handleConfirmDelivery = async () => {
    try {
      await confirmDelivery.mutateAsync({ id, notes: confirmNotes });
      showToast("Delivery confirmed successfully!", "success");
      setShowConfirmModal(false);
      setConfirmNotes("");
      refetch();
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to confirm delivery",
        "error",
      );
    }
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!delivery)
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>
          Delivery not found
        </Text>
      </View>
    );

  const isDelivered = delivery.status === "delivered";
  const isPaused = delivery.status === "paused";
  const isConfirmed = delivery.customerConfirmation?.confirmed;
  const needsConfirmation = isDelivered && !isConfirmed;

  // Check if delivery is affected by subscription pause
  const isSubscriptionPaused =
    pauseHistory?.currentStatus?.subscription === "paused";
  const isSynced = pauseHistory?.currentStatus?.isInSync;

  const TimelineItem = ({ label, date, isCompleted, isLast, status }) => {
    let dotColor = colors.gray[300];
    let icon = null;

    if (status === "paused") {
      dotColor = colors.warning;
      icon = <Ionicons name="pause" size={12} color="#fff" />;
    } else if (isCompleted) {
      dotColor = colors.success;
      icon = <Ionicons name="checkmark" size={12} color="#fff" />;
    }

    return (
      <View
        style={[
          styles.timelineItem,
          !isLast && { borderBottomColor: colors.border },
        ]}
      >
        <View style={styles.timelineLeft}>
          <View style={[styles.timelineDot, { backgroundColor: dotColor }]}>
            {icon}
          </View>
          {!isLast && (
            <View
              style={[
                styles.timelineLine,
                { backgroundColor: colors.gray[300] },
              ]}
            />
          )}
        </View>
        <View style={styles.timelineContent}>
          <Text
            style={[
              styles.timelineLabel,
              {
                color:
                  isCompleted || status === "paused"
                    ? dotColor
                    : colors.textSecondary,
              },
            ]}
          >
            {label}
            {status === "paused" && " (Paused)"}
          </Text>
          {date && (
            <Text
              style={[styles.timelineDate, { color: colors.textSecondary }]}
            >
              {formatDateTime(date)}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.primary}
        />
      }
    >
      <Header title="Delivery Details" showBack={true} />
      <View style={styles.content}>
        {/* Sync Status Banner */}
        {!isSynced && !isPaused && (
          <TouchableOpacity
            style={[
              styles.syncBanner,
              { backgroundColor: colors.warning + "15" },
            ]}
            onPress={handleManualSync}
          >
            <Ionicons name="sync-outline" size={20} color={colors.warning} />
            <Text style={[styles.syncText, { color: colors.warning }]}>
              {isSubscriptionPaused
                ? "Subscription is paused. Tap to sync delivery status."
                : "Delivery status may be out of sync. Tap to sync."}
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.warning} />
          </TouchableOpacity>
        )}

        {/* Paused Banner */}
        {isPaused && (
          <View
            style={[
              styles.pausedBanner,
              { backgroundColor: colors.warning + "15" },
            ]}
          >
            <Ionicons name="pause-circle" size={24} color={colors.warning} />
            <View style={styles.pausedContent}>
              <Text style={[styles.pausedTitle, { color: colors.warning }]}>
                Delivery Paused
              </Text>
              <Text
                style={[styles.pausedMessage, { color: colors.textSecondary }]}
              >
                This delivery has been paused because your subscription was
                paused.
              </Text>
            </View>
          </View>
        )}

        {/* Header Card */}
        <Card style={styles.headerCard}>
          <View style={styles.headerRow}>
            <Text style={[styles.deliveryId, { color: colors.primary }]}>
              #{delivery._id?.slice(-8)}
            </Text>
            <StatusBadge status={delivery.status} size="lg" />
          </View>
          <Text style={[styles.planName, { color: colors.text }]}>
            {delivery.planDetails?.planName || "Gas Delivery"}
          </Text>
          <Text style={[styles.planSize, { color: colors.textSecondary }]}>
            {delivery.planDetails?.size} -{" "}
            {delivery.planDetails?.frequency || "One-time"}
          </Text>
        </Card>

        {/* Subscription Status Card */}
        {item.subscriptionId && (
          <Card style={styles.subscriptionCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Subscription Status
            </Text>

            <View style={styles.subscriptionStatusRow}>
              <SubscriptionStatusBadge
                subscription={item.subscriptionId}
                size="lg"
              />
            </View>

            <View style={styles.subscriptionDetails}>
              <View style={styles.infoRow}>
                <Ionicons
                  name="document-text-outline"
                  size={16}
                  color={colors.gray[500]}
                />
                <View style={styles.infoContent}>
                  <Text
                    style={[styles.infoLabel, { color: colors.textSecondary }]}
                  >
                    Plan Name
                  </Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {item.subscriptionId.planName}
                  </Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Ionicons
                  name="cube-outline"
                  size={16}
                  color={colors.gray[500]}
                />
                <View style={styles.infoContent}>
                  <Text
                    style={[styles.infoLabel, { color: colors.textSecondary }]}
                  >
                    Size & Frequency
                  </Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {item.subscriptionId.size} - {item.subscriptionId.frequency}
                  </Text>
                </View>
              </View>

              <View style={styles.infoRow}>
                <Ionicons
                  name="calendar-outline"
                  size={16}
                  color={colors.gray[500]}
                />
                <View style={styles.infoContent}>
                  <Text
                    style={[styles.infoLabel, { color: colors.textSecondary }]}
                  >
                    Subscription Period
                  </Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {formatDate(item.subscriptionId.startDate)} -{" "}
                    {formatDate(item.subscriptionId.endDate)}
                  </Text>
                </View>
              </View>

              {/* Show pause/cancel/expiry dates if applicable */}
              {item.subscriptionId.pausedAt && (
                <View style={styles.infoRow}>
                  <Ionicons
                    name="pause-circle"
                    size={16}
                    color={colors.warning}
                  />
                  <View style={styles.infoContent}>
                    <Text
                      style={[
                        styles.infoLabel,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Paused On
                    </Text>
                    <Text style={[styles.infoValue, { color: colors.warning }]}>
                      {formatDateTime(item.subscriptionId.pausedAt)}
                    </Text>
                  </View>
                </View>
              )}

              {item.subscriptionId.cancelledAt && (
                <View style={styles.infoRow}>
                  <Ionicons
                    name="close-circle"
                    size={16}
                    color={colors.error}
                  />
                  <View style={styles.infoContent}>
                    <Text
                      style={[
                        styles.infoLabel,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Cancelled On
                    </Text>
                    <Text style={[styles.infoValue, { color: colors.error }]}>
                      {formatDateTime(item.subscriptionId.cancelledAt)}
                    </Text>
                  </View>
                </View>
              )}

              {item.subscriptionId.expiredAt && (
                <View style={styles.infoRow}>
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={colors.error}
                  />
                  <View style={styles.infoContent}>
                    <Text
                      style={[
                        styles.infoLabel,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Expired On
                    </Text>
                    <Text style={[styles.infoValue, { color: colors.error }]}>
                      {formatDateTime(item.subscriptionId.expiredAt)}
                    </Text>
                  </View>
                </View>
              )}
            </View>

            {/* Impact Message */}
            {item.subscriptionId.status !== "active" && (
              <View
                style={[
                  styles.impactMessage,
                  { backgroundColor: colors.warning + "10" },
                ]}
              >
                <Ionicons
                  name="information-circle"
                  size={20}
                  color={colors.warning}
                />
                <Text
                  style={[styles.impactText, { color: colors.textSecondary }]}
                >
                  {item.subscriptionId.status === "paused" &&
                    "This delivery is affected by your subscription being paused. The delivery will resume when you resume your subscription."}
                  {item.subscriptionId.status === "expired" &&
                    "Your subscription has expired. Please renew to continue receiving deliveries."}
                  {item.subscriptionId.status === "cancelled" &&
                    "Your subscription has been cancelled. Contact support if you believe this is an error."}
                </Text>
              </View>
            )}
          </Card>
        )}

        {/* Delivery Info Card */}
        <Card style={styles.infoCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Delivery Information
          </Text>

          <View style={styles.infoRow}>
            <Ionicons
              name="calendar-outline"
              size={20}
              color={colors.gray[500]}
            />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Scheduled Date
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {formatDateTime(delivery.deliveryDate)}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={20}
              color={colors.gray[500]}
            />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Delivery Address
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {delivery.address}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="person-outline"
              size={20}
              color={colors.gray[500]}
            />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Customer
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {delivery.customerName}
              </Text>
              <Text style={[styles.infoValue, { color: colors.textSecondary }]}>
                {delivery.customerPhone}
              </Text>
            </View>
          </View>
        </Card>

        {/* Timeline Card */}
        <Card style={styles.timelineCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Delivery Timeline
          </Text>

          <TimelineItem
            label="Order Created"
            date={delivery.createdAt}
            isCompleted={true}
            isLast={false}
          />

          <TimelineItem
            label="Scheduled"
            date={delivery.scheduledDate}
            isCompleted={true}
            isLast={false}
          />

          <TimelineItem
            label="Out for Delivery"
            date={delivery.assignedAt}
            isCompleted={
              delivery.status !== "pending" && delivery.status !== "paused"
            }
            status={delivery.status === "paused" ? "paused" : null}
            isLast={false}
          />

          <TimelineItem
            label="Delivered"
            date={delivery.deliveredAt}
            isCompleted={isDelivered}
            isLast={true}
          />
        </Card>

        {/* Pause History */}
        {pauseHistory?.deliveryPauses?.length > 0 && (
          <Card style={styles.historyCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Pause History
            </Text>
            {pauseHistory.deliveryPauses.map((pause, index) => (
              <View
                key={index}
                style={[
                  styles.historyItem,
                  { borderBottomColor: colors.border },
                ]}
              >
                <View style={styles.historyRow}>
                  <Text
                    style={[styles.historyAction, { color: colors.warning }]}
                  >
                    {pause.action === "paused" ? "Paused" : "Resumed"}
                  </Text>
                  <Text
                    style={[
                      styles.historyDate,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {formatDateTime(pause.date)}
                  </Text>
                </View>
                {pause.reason && (
                  <Text
                    style={[
                      styles.historyReason,
                      { color: colors.textSecondary },
                    ]}
                  >
                    Reason: {pause.reason}
                  </Text>
                )}
              </View>
            ))}
          </Card>
        )}

        {/* Confirmation Section */}
        {needsConfirmation && (
          <Card style={styles.confirmCard}>
            <View style={styles.confirmHeader}>
              <Ionicons
                name="checkmark-circle-outline"
                size={32}
                color={colors.success}
              />
              <Text style={[styles.confirmTitle, { color: colors.text }]}>
                Confirm Delivery
              </Text>
            </View>
            <Text
              style={[styles.confirmMessage, { color: colors.textSecondary }]}
            >
              Please confirm that you have received your gas delivery. This
              helps us track successful deliveries.
            </Text>
            <Button
              title="Confirm Delivery"
              onPress={() => setShowConfirmModal(true)}
              fullWidth
              style={styles.confirmButton}
            />
          </Card>
        )}

        {/* Confirmed Section */}
        {isConfirmed && (
          <Card style={styles.confirmedCard}>
            <View style={styles.confirmedHeader}>
              <Ionicons
                name="checkmark-circle"
                size={32}
                color={colors.success}
              />
              <View>
                <Text style={[styles.confirmedTitle, { color: colors.text }]}>
                  Delivery Confirmed
                </Text>
                <Text
                  style={[
                    styles.confirmedDate,
                    { color: colors.textSecondary },
                  ]}
                >
                  Confirmed on{" "}
                  {formatDateTime(delivery.customerConfirmation?.confirmedAt)}
                </Text>
              </View>
            </View>
            {delivery.customerConfirmation?.customerNotes && (
              <Text
                style={[styles.confirmedNotes, { color: colors.textSecondary }]}
              >
                Notes: {delivery.customerConfirmation.customerNotes}
              </Text>
            )}
          </Card>
        )}
      </View>

      {/* Confirmation Modal */}
      <Modal
        visible={showConfirmModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[styles.modalContent, { backgroundColor: colors.surface }]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Confirm Delivery
              </Text>
              <TouchableOpacity onPress={() => setShowConfirmModal(false)}>
                <Ionicons name="close" size={24} color={colors.gray[500]} />
              </TouchableOpacity>
            </View>

            <Text
              style={[styles.modalMessage, { color: colors.textSecondary }]}
            >
              Have you received your gas delivery in good condition?
            </Text>

            <TextInput
              style={[
                styles.notesInput,
                {
                  backgroundColor: colors.gray[100],
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Add any notes (optional)"
              placeholderTextColor={colors.gray[400]}
              value={confirmNotes}
              onChangeText={setConfirmNotes}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />

            <View style={styles.modalButtons}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => setShowConfirmModal(false)}
                style={styles.modalButton}
              />
              <Button
                title="Confirm"
                onPress={handleConfirmDelivery}
                loading={confirmDelivery.isPending}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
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
    justifyContent: "center",
    alignItems: "center",
  },
  notFoundText: {
    fontSize: 16,
  },
  syncBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  syncText: {
    flex: 1,
    fontSize: 13,
  },
  pausedBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  pausedContent: {
    flex: 1,
  },
  pausedTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  pausedMessage: {
    fontSize: 12,
  },
  headerCard: {
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  deliveryId: {
    fontSize: 14,
    fontWeight: "600",
  },
  planName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  planSize: {
    fontSize: 14,
  },
  infoCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 12,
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
    fontWeight: "500",
  },
  timelineCard: {
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: "row",
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
  },
  timelineLeft: {
    alignItems: "center",
    marginRight: 16,
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
  },
  timelineLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  timelineDate: {
    fontSize: 12,
  },
  historyCard: {
    marginBottom: 16,
  },
  historyItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historyAction: {
    fontSize: 13,
    fontWeight: "500",
  },
  historyDate: {
    fontSize: 11,
  },
  historyReason: {
    fontSize: 11,
    marginTop: 4,
  },
  confirmCard: {
    marginBottom: 16,
    alignItems: "center",
    padding: 20,
  },
  confirmHeader: {
    alignItems: "center",
    marginBottom: 12,
  },
  confirmTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
  confirmMessage: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
  },
  confirmButton: {
    marginTop: 8,
  },
  confirmedCard: {
    marginBottom: 16,
  },
  confirmedHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  confirmedTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  confirmedDate: {
    fontSize: 12,
  },
  confirmedNotes: {
    fontSize: 14,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalMessage: {
    fontSize: 14,
    marginBottom: 16,
  },
  notesInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    minHeight: 80,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
  },
  modalButton: {
    flex: 1,
  },

   subscriptionCard: {
    marginBottom: 16,
  },
  subscriptionStatusRow: {
    marginBottom: 16,
  },
  subscriptionDetails: {
    gap: 12,
  },
  impactMessage: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  impactText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 10,
  },
  warningText: {
    fontSize: 11,
    fontWeight: '500',
  },
  subscriptionStatusContainer: {
    marginBottom: 10,
    gap: 6,
  },
  subscriptionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  subscriptionInfoText: {
    fontSize: 11,
  },
});
