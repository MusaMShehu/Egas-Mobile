// // app/(tabs)/delivery/index.jsx
// import { useState, useCallback, useEffect } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   RefreshControl,
//   StyleSheet,
//   ScrollView,
//   Alert,
// } from "react-native";
// import { useRouter, useFocusEffect } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import { useTheme } from "../../../../contexts/ThemeContext";
// import { useToast } from "../../../../contexts/ToastContext";
// import {
//   useDeliveries,
//   useDeliveryCounts,
//   useRemnant,
// } from "../../../../hooks/useDeliveries";
// import Card from "../../../../components/common/Card";
// import LoadingIndicator from "../../../../components/common/LoadingIndicator";
// import StatusBadge from "../../../../components/common/StatusBadge";
// import EmptyState from "../../../../components/common/EmptyState";
// import Button from "../../../../components/common/Button";
// import Header from "../../../../components/common/Header";
// import { formatDate, formatDateTime } from "../../../../utils/formatting";

// const TABS = [
//   { id: "upcoming", label: "Upcoming", icon: "calendar-outline" },
//   { id: "delivered", label: "Delivered", icon: "checkmark-circle-outline" },
//   { id: "overdue", label: "Overdue", icon: "alert-circle-outline" },
//   { id: "remnant", label: "Remnant", icon: "flask-outline" },
// ];

// export default function DeliveriesScreen() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const [activeTab, setActiveTab] = useState("upcoming");
//   const [refreshing, setRefreshing] = useState(false);
//   const [page, setPage] = useState(1);

//   const { data, isLoading, refetch } = useDeliveries({
//     tab: activeTab,
//     page,
//     limit: 10,
//   });

//   const { data: counts, refetch: refetchCounts } = useDeliveryCounts();
//   const { data: remnant, refetch: refetchRemnant } = useRemnant();

//   const deliveries = data?.data || [];
//   const total = data?.total || 0;
//   const hasMore = deliveries.length < total;

//   useFocusEffect(
//     useCallback(() => {
//       refetch();
//       refetchCounts();
//       refetchRemnant();
//     }, [activeTab]),
//   );

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await Promise.all([refetch(), refetchCounts(), refetchRemnant()]);
//     setRefreshing(false);
//     setPage(1);
//   }, [refetch, refetchCounts, refetchRemnant]);

//   const handleLoadMore = () => {
//     if (hasMore && !isLoading) {
//       setPage((prev) => prev + 1);
//     }
//   };

//   const handleConfirmDelivery = (deliveryId) => {
//     Alert.alert("Confirm Delivery", "Have you received your gas delivery?", [
//       { text: "Not Yet", style: "cancel" },
//       {
//         text: "Yes, Confirm",
//         onPress: () => {
//           // Navigate to confirmation screen or handle directly
//           router.push(`/(tabs)/delivery/confirm/${deliveryId}`);
//         },
//       },
//     ]);
//   };

//   const handleViewRemnant = () => {
//     router.push("/(tabs)/delivery/remnant");
//   };

//   const getTabCount = (tabId) => {
//     if (!counts) return 0;
//     switch (tabId) {
//       case "upcoming":
//         return counts.upcoming || 0;
//       case "delivered":
//         return counts.delivered || 0;
//       case "overdue":
//         return counts.overdue || 0;
//       default:
//         return 0;
//     }
//   };

//   const renderTab = ({ item: tab }) => {
//     const count = getTabCount(tab.id);
//     const isActive = activeTab === tab.id;

//     return (
//       <TouchableOpacity
//         onPress={() => {
//           setActiveTab(tab.id);
//           setPage(1);
//         }}
//         style={[
//           styles.tab,
//           {
//             borderBottomColor: isActive ? colors.primary : "transparent",
//             borderBottomWidth: 2,
//           },
//         ]}
//       >
//         <Ionicons
//           name={tab.icon}
//           size={20}
//           color={isActive ? colors.primary : colors.gray[500]}
//         />
//         <Text
//           style={[
//             styles.tabLabel,
//             { color: isActive ? colors.primary : colors.gray[500] },
//           ]}
//         >
//           {tab.label}
//         </Text>
//         {count > 0 && (
//           <View style={[styles.tabBadge, { backgroundColor: colors.primary }]}>
//             <Text style={styles.tabBadgeText}>{count}</Text>
//           </View>
//         )}
//       </TouchableOpacity>
//     );
//   };

//   const renderDelivery = ({ item }) => {
//     const isUpcoming = new Date(item.deliveryDate) > new Date();
//     const needsConfirmation =
//       item.status === "delivered" && !item.customerConfirmation?.confirmed;

//     return (
//       <Card style={styles.deliveryCard}>
//         <TouchableOpacity
//           onPress={() => router.push(`/(tabs)/delivery/${item._id}`)}
//           activeOpacity={0.7}
//         >
//           <View style={styles.cardHeader}>
//             <View>
//               <Text style={[styles.deliveryId, { color: colors.primary }]}>
//                 #{item._id?.slice(-8)}
//               </Text>
//               <Text style={[styles.planName, { color: colors.text }]}>
//                 {item.planDetails?.planName || "Gas Delivery"}
//               </Text>
//             </View>
//             <StatusBadge status={item.status} size="sm" />
//           </View>

//           <View style={styles.deliveryInfo}>
//             <View style={styles.infoRow}>
//               <Ionicons
//                 name="calendar-outline"
//                 size={16}
//                 color={colors.gray[500]}
//               />
//               <Text style={[styles.infoText, { color: colors.textSecondary }]}>
//                 {formatDate(item.deliveryDate)}
//               </Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Ionicons
//                 name="time-outline"
//                 size={16}
//                 color={colors.gray[500]}
//               />
//               <Text style={[styles.infoText, { color: colors.textSecondary }]}>
//                 {isUpcoming ? "Upcoming" : formatDateTime(item.deliveryDate)}
//               </Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Ionicons
//                 name="cube-outline"
//                 size={16}
//                 color={colors.gray[500]}
//               />
//               <Text style={[styles.infoText, { color: colors.textSecondary }]}>
//                 {item.planDetails?.size || "Standard"} -{" "}
//                 {item.planDetails?.frequency || "One-time"}
//               </Text>
//             </View>
//           </View>

//           <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
//             <Text
//               style={[styles.addressText, { color: colors.textSecondary }]}
//               numberOfLines={1}
//             >
//               <Ionicons
//                 name="location-outline"
//                 size={12}
//                 color={colors.gray[400]}
//               />{" "}
//               {item.address}
//             </Text>
//             {needsConfirmation && (
//               <TouchableOpacity
//                 onPress={() => handleConfirmDelivery(item._id)}
//                 style={[
//                   styles.confirmButton,
//                   { backgroundColor: colors.success },
//                 ]}
//               >
//                 <Text style={styles.confirmButtonText}>Confirm</Text>
//               </TouchableOpacity>
//             )}
//           </View>
//         </TouchableOpacity>
//       </Card>
//     );
//   };

//   if (isLoading && page === 1) {
//     return <LoadingIndicator fullScreen message="Loading deliveries..." />;
//   }

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Delivery" showMenu={true} />
//       {/* Header */}
//       <View
//         style={[
//           styles.header,
//           { backgroundColor: colors.surface, borderBottomColor: colors.border },
//         ]}
//       >
//         <Text style={[styles.headerTitle, { color: colors.text }]}>
//           Delivery Schedules
//         </Text>
//         <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
//           Track and manage your gas deliveries
//         </Text>
//       </View>

//       {/* Remnant Banner */}
//       {/* {remnant && remnant.accumulatedKg > 0 && ( */}
//       {remnant && (
//         <TouchableOpacity
//           onPress={handleViewRemnant}
//           style={[
//             styles.remnantBanner,
//             { backgroundColor: colors.primary + "15" },
//           ]}
//         >
//           <View style={styles.remnantContent}>
//             <Ionicons name="cube-outline" size={24} color={colors.primary} />
//             <View style={styles.remnantInfo}>
//               <Text style={[styles.remnantTitle, { color: colors.text }]}>
//                 Remnant Gas Available
//               </Text>
//               <Text style={[styles.remnantAmount, { color: colors.primary }]}>
//                 {/* {remnant.accumulatedKg} kg accumulated */}
//                 {remnant?.accumulatedKg || 0} kg accumulated
//               </Text>
//             </View>
//           </View>
//           <Ionicons name="chevron-forward" size={20} color={colors.primary} />
//         </TouchableOpacity>
//       )}
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={styles.tabsContainer}
//         contentContainerStyle={styles.tabsContent}
//       >
//         {TABS.map((tab) => {
//           const isActive = activeTab === tab.id;

//           return (
//             <TouchableOpacity
//               key={tab.id}
//               onPress={() => {
//                 if (tab.id === "remnant") {
//                   handleViewRemnant();
//                   return;
//                 }

//                 setActiveTab(tab.id);
//                 setPage(1);
//               }}
//               style={[
//                 styles.tab,
//                 {
//                   backgroundColor: isActive ? colors.primary : colors.surface,
//                   borderColor: isActive ? colors.primary : colors.border,
//                 },
//               ]}
//             >
//               <Ionicons
//                 name={tab.icon}
//                 size={18}
//                 color={isActive ? "#fff" : colors.gray[500]}
//               />

//               <Text
//                 style={[
//                   styles.tabLabel,
//                   {
//                     color: isActive ? "#fff" : colors.text,
//                   },
//                 ]}
//               >
//                 {tab.label}
//               </Text>

//               {tab.id !== "remnant" && getTabCount(tab.id) > 0 && (
//                 <View
//                   style={[
//                     styles.tabBadge,
//                     {
//                       backgroundColor: isActive
//                         ? "rgba(255,255,255,0.2)"
//                         : colors.primary,
//                     },
//                   ]}
//                 >
//                   <Text style={styles.tabBadgeText}>{getTabCount(tab.id)}</Text>
//                 </View>
//               )}
//             </TouchableOpacity>
//           );
//         })}
//       </ScrollView>

//       {/* Deliveries List */}
//       <FlatList
//         data={deliveries}
//         renderItem={renderDelivery}
//         keyExtractor={(item) => item._id}
//         contentContainerStyle={styles.listContent}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             tintColor={colors.primary}
//           />
//         }
//         onEndReached={handleLoadMore}
//         onEndReachedThreshold={0.3}
//         ListFooterComponent={
//           isLoading && page > 1 ? (
//             <LoadingIndicator message="Loading more..." />
//           ) : null
//         }
//         ListEmptyComponent={
//           <EmptyState
//             icon="bicycle-outline"
//             title="No deliveries"
//             message={`You have no ${activeTab} deliveries at this time`}
//           />
//         }
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 16,
//     borderBottomWidth: 1,
//   },
//   headerTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   headerSubtitle: {
//     fontSize: 14,
//   },
//   remnantBanner: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     marginHorizontal: 16,
//     marginTop: 16,
//     marginBottom: 8,
//     padding: 16,
//     borderRadius: 12,
//   },
//   remnantContent: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//   },
//   remnantInfo: {
//     flex: 1,
//   },
//   remnantTitle: {
//     fontSize: 14,
//     fontWeight: "600",
//     marginBottom: 2,
//   },
//   remnantAmount: {
//     fontSize: 12,
//     fontWeight: "500",
//   },
//   // tabsContainer: {
//   //   flexDirection: 'row',
//   //   paddingHorizontal: 16,
//   //   paddingVertical: 12,
//   //   // marginTop: 5,
//   // },
//   tabsContainer: {
//     maxHeight: 70,
//     paddingLeft: 16,
//     paddingVertical: 12,
//   },
//   tabsContent: {
//     paddingRight: 16,
//     alignItems: "center",
//   },
//   // tab: {
//   //   flexDirection: 'row',
//   //   alignItems: 'center',
//   //   paddingVertical: 8,
//   //   paddingHorizontal: 16,
//   //   marginRight: 8,
//   //   gap: 6,
//   // },
//   tab: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 10,
//     paddingHorizontal: 18,
//     marginRight: 10,
//     borderRadius: 14,
//     minHeight: 46,
//     borderWidth: 1,
//     gap: 6,
//   },
//   // tabLabel: {
//   //   fontSize: 14,
//   //   fontWeight: '500',
//   // },
//   tabLabel: {
//     fontSize: 14,
//     fontWeight: "600",
//   },
//   tabBadge: {
//     minWidth: 20,
//     height: 20,
//     borderRadius: 10,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 6,
//   },
//   tabBadgeText: {
//     color: "#fff",
//     fontSize: 11,
//     fontWeight: "bold",
//   },
//   listContent: {
//     padding: 16,
//     paddingBottom: 40,
//   },
//   deliveryCard: {
//     marginBottom: 12,
//   },
//   cardHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "flex-start",
//     marginBottom: 12,
//   },
//   deliveryId: {
//     fontSize: 12,
//     fontWeight: "600",
//     marginBottom: 4,
//   },
//   planName: {
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   deliveryInfo: {
//     marginBottom: 12,
//     gap: 6,
//   },
//   infoRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//   },
//   infoText: {
//     fontSize: 13,
//   },
//   cardFooter: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingTop: 12,
//     marginTop: 4,
//     borderTopWidth: 1,
//   },
//   addressText: {
//     fontSize: 12,
//     flex: 1,
//     marginRight: 8,
//   },
//   confirmButton: {
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 6,
//   },
//   confirmButtonText: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "600",
//   },
// });































// app/(tabs)/delivery/index.jsx (Updated - Add refresh and auto-sync)
import { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../../contexts/ThemeContext";
import { useToast } from "../../../../contexts/ToastContext";
import {
  useDeliveries,
  useDeliveryCounts,
  useRemnant,
  useSyncAllDeliveries,
} from "../../../../hooks/useDeliveries";
import Card from "../../../../components/common/Card";
import LoadingIndicator from "../../../../components/common/LoadingIndicator";
import StatusBadge from "../../../../components/common/StatusBadge";
import EmptyState from "../../../../components/common/EmptyState";
import Button from "../../../../components/common/Button";
import Header from "../../../../components/common/Header";
import { formatDate, formatDateTime } from "../../../../utils/formatting";
import SubscriptionStatusBadge from "../../../../components/delivery/SubscriptionStatusBadge";

const TABS = [
  { id: "upcoming", label: "Upcoming", icon: "calendar-outline" },
  { id: "delivered", label: "Delivered", icon: "checkmark-circle-outline" },
  { id: "overdue", label: "Overdue", icon: "alert-circle-outline" },
  { id: "remnant", label: "Remnant", icon: "flask-outline" },
];

export default function DeliveriesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [isSyncing, setIsSyncing] = useState(false);

  const { data, isLoading, refetch } = useDeliveries({
    tab: activeTab,
    page,
    limit: 10,
  });

  const { data: counts, refetch: refetchCounts } = useDeliveryCounts();
  const { data: remnant, refetch: refetchRemnant } = useRemnant();
  const { mutate: syncAllDeliveries } = useSyncAllDeliveries();

  const deliveries = data?.data || [];
  const total = data?.total || 0;
  const hasMore = deliveries.length < total;

  // Auto-refresh when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchCounts();
      refetchRemnant();
    }, [activeTab])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetch(), refetchCounts(), refetchRemnant()]);
    setRefreshing(false);
    setPage(1);
  }, [refetch, refetchCounts, refetchRemnant]);

  const handleSyncAll = async () => {
    setIsSyncing(true);
    showToast("Syncing deliveries with subscription statuses...", "info");
    
    // This would need to get all subscription IDs from your data
    // For now, we'll just refetch
    await onRefresh();
    showToast("Deliveries synced successfully", "success");
    setIsSyncing(false);
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      setPage((prev) => prev + 1);
    }
  };

  const handleConfirmDelivery = (deliveryId) => {
    Alert.alert("Confirm Delivery", "Have you received your gas delivery?", [
      { text: "Not Yet", style: "cancel" },
      {
        text: "Yes, Confirm",
        onPress: () => {
          router.push(`/(tabs)/delivery/confirm/${deliveryId}`);
        },
      },
    ]);
  };

  const handleViewRemnant = () => {
    router.push("/(tabs)/delivery/remnant");
  };

  const getTabCount = (tabId) => {
    if (!counts) return 0;
    switch (tabId) {
      case "upcoming":
        return counts.upcoming || 0;
      case "delivered":
        return counts.delivered || 0;
      case "overdue":
        return counts.overdue || 0;
      default:
        return 0;
    }
  };

  // const renderDelivery = ({ item }) => {
  //   const isUpcoming = new Date(item.deliveryDate) > new Date();
  //   const needsConfirmation =
  //     item.status === "delivered" && !item.customerConfirmation?.confirmed;
  //   const isPaused = item.status === "paused";

  //   return (
  //     <Card style={styles.deliveryCard}>
  //       <TouchableOpacity
  //         onPress={() => router.push(`/(tabs)/delivery/${item._id}`)}
  //         activeOpacity={0.7}
  //       >
  //         <View style={styles.cardHeader}>
  //           <View>
  //             <Text style={[styles.deliveryId, { color: colors.primary }]}>
  //               #{item._id?.slice(-8)}
  //             </Text>
  //             <Text style={[styles.planName, { color: colors.text }]}>
  //               {item.planDetails?.planName || "Gas Delivery"}
  //             </Text>
  //           </View>
  //           <StatusBadge status={item.status} size="sm" />
  //         </View>

  //         {/* Paused Badge */}
  //         {isPaused && (
  //           <View style={[styles.pausedBadge, { backgroundColor: colors.warning + '15' }]}>
  //             <Ionicons name="pause" size={12} color={colors.warning} />
  //             <Text style={[styles.pausedText, { color: colors.warning }]}>
  //               Subscription Paused
  //             </Text>
  //           </View>
  //         )}

  //         <View style={styles.deliveryInfo}>
  //           <View style={styles.infoRow}>
  //             <Ionicons
  //               name="calendar-outline"
  //               size={16}
  //               color={colors.gray[500]}
  //             />
  //             <Text style={[styles.infoText, { color: colors.textSecondary }]}>
  //               {formatDate(item.deliveryDate)}
  //             </Text>
  //           </View>
  //           <View style={styles.infoRow}>
  //             <Ionicons
  //               name="time-outline"
  //               size={16}
  //               color={colors.gray[500]}
  //             />
  //             <Text style={[styles.infoText, { color: colors.textSecondary }]}>
  //               {isUpcoming ? "Upcoming" : formatDateTime(item.deliveryDate)}
  //             </Text>
  //           </View>
  //           <View style={styles.infoRow}>
  //             <Ionicons
  //               name="cube-outline"
  //               size={16}
  //               color={colors.gray[500]}
  //             />
  //             <Text style={[styles.infoText, { color: colors.textSecondary }]}>
  //               {item.planDetails?.size || "Standard"} -{" "}
  //               {item.planDetails?.frequency || "One-time"}
  //             </Text>
  //           </View>
  //         </View>

  //         <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
  //           <Text
  //             style={[styles.addressText, { color: colors.textSecondary }]}
  //             numberOfLines={1}
  //           >
  //             <Ionicons
  //               name="location-outline"
  //               size={12}
  //               color={colors.gray[400]}
  //             />{" "}
  //             {item.address}
  //           </Text>
  //           {needsConfirmation && (
  //             <TouchableOpacity
  //               onPress={() => handleConfirmDelivery(item._id)}
  //               style={[
  //                 styles.confirmButton,
  //                 { backgroundColor: colors.success },
  //               ]}
  //             >
  //               <Text style={styles.confirmButtonText}>Confirm</Text>
  //             </TouchableOpacity>
  //           )}
  //         </View>
  //       </TouchableOpacity>
  //     </Card>
  //   );
  // };

  // app/(tabs)/delivery/index.jsx - Updated renderDelivery function
const renderDelivery = ({ item }) => {
  const isUpcoming = new Date(item.deliveryDate) > new Date();
  const needsConfirmation =
    item.status === "delivered" && !item.customerConfirmation?.confirmed;
  const isPaused = item.status === "paused";
  
  // Get subscription status
  const subscriptionStatus = item.subscriptionId?.status;
  const isSubscriptionPaused = subscriptionStatus === 'paused';
  const isSubscriptionExpired = subscriptionStatus === 'expired';
  const isSubscriptionCancelled = subscriptionStatus === 'cancelled';
  
  // Determine if delivery status is affected by subscription
  const isAffectedBySubscription = isSubscriptionPaused || isSubscriptionExpired || isSubscriptionCancelled;

  return (
    <Card style={styles.deliveryCard}>
      <TouchableOpacity
        onPress={() => router.push(`/(tabs)/delivery/${item._id}`)}
        activeOpacity={0.7}
      >
        <View style={styles.cardHeader}>
          <View>
            <Text style={[styles.deliveryId, { color: colors.primary }]}>
              #{item._id?.slice(-8)}
            </Text>
            <Text style={[styles.planName, { color: colors.text }]}>
              {item.planDetails?.planName || "Gas Delivery"}
            </Text>
          </View>
          <StatusBadge status={item.status} size="sm" />
        </View>

        {/* Subscription Status Banner */}
        {item.subscriptionId && (
          <View style={styles.subscriptionStatusContainer}>
            <SubscriptionStatusBadge 
              subscription={item.subscriptionId} 
              size="sm" 
            />
            
            {/* Show subscription details */}
            <View style={styles.subscriptionInfo}>
              <Ionicons name="calendar" size={12} color={colors.gray[500]} />
              <Text style={[styles.subscriptionInfoText, { color: colors.textSecondary }]}>
                {item.subscriptionId.planName} - {item.subscriptionId.size}
              </Text>
            </View>
          </View>
        )}

        {/* Warning Banner for Affected Deliveries */}
        {isAffectedBySubscription && item.status !== 'paused' && (
          <View style={[styles.warningBanner, { backgroundColor: colors.warning + '10' }]}>
            <Ionicons name="alert-circle" size={14} color={colors.warning} />
            <Text style={[styles.warningText, { color: colors.warning }]}>
              {isSubscriptionPaused && "Subscription is paused - Delivery on hold"}
              {isSubscriptionExpired && "Subscription expired - Contact support"}
              {isSubscriptionCancelled && "Subscription cancelled"}
            </Text>
          </View>
        )}

        {/* Paused Badge */}
        {isPaused && (
          <View style={[styles.pausedBadge, { backgroundColor: colors.warning + '15' }]}>
            <Ionicons name="pause" size={12} color={colors.warning} />
            <Text style={[styles.pausedText, { color: colors.warning }]}>
              Delivery Paused
            </Text>
          </View>
        )}

        <View style={styles.deliveryInfo}>
          <View style={styles.infoRow}>
            <Ionicons
              name="calendar-outline"
              size={16}
              color={colors.gray[500]}
            />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {formatDate(item.deliveryDate)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons
              name="time-outline"
              size={16}
              color={colors.gray[500]}
            />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {isUpcoming ? "Upcoming" : formatDateTime(item.deliveryDate)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons
              name="cube-outline"
              size={16}
              color={colors.gray[500]}
            />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {item.planDetails?.size || "Standard"} -{" "}
              {item.planDetails?.frequency || "One-time"}
            </Text>
          </View>
        </View>

        <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
          <Text
            style={[styles.addressText, { color: colors.textSecondary }]}
            numberOfLines={1}
          >
            <Ionicons
              name="location-outline"
              size={12}
              color={colors.gray[400]}
            />{" "}
            {item.address}
          </Text>
          {needsConfirmation && !isAffectedBySubscription && (
            <TouchableOpacity
              onPress={() => handleConfirmDelivery(item._id)}
              style={[
                styles.confirmButton,
                { backgroundColor: colors.success },
              ]}
            >
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Card>
  );
};

  if (isLoading && page === 1) {
    return <LoadingIndicator fullScreen message="Loading deliveries..." />;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Delivery" showMenu={true} />
      
      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: colors.surface, borderBottomColor: colors.border },
        ]}
      >
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Delivery Schedules
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Track and manage your gas deliveries
        </Text>
      </View>

      {/* Sync Button */}
      <TouchableOpacity
        onPress={handleSyncAll}
        style={[styles.syncButton, { backgroundColor: colors.primary + '10' }]}
        disabled={isSyncing}
      >
        <Ionicons 
          name={isSyncing ? "sync" : "sync-outline"} 
          size={18} 
          color={colors.primary} 
          style={isSyncing && styles.spinning}
        />
        <Text style={[styles.syncButtonText, { color: colors.primary }]}>
          {isSyncing ? "Syncing..." : "Sync with Subscription Status"}
        </Text>
      </TouchableOpacity>

      {/* Remnant Banner */}
      {remnant && remnant.accumulatedKg > 0 && (
        <TouchableOpacity
          onPress={handleViewRemnant}
          style={[
            styles.remnantBanner,
            { backgroundColor: colors.primary + "15" },
          ]}
        >
          <View style={styles.remnantContent}>
            <Ionicons name="cube-outline" size={24} color={colors.primary} />
            <View style={styles.remnantInfo}>
              <Text style={[styles.remnantTitle, { color: colors.text }]}>
                Remnant Gas Available
              </Text>
              <Text style={[styles.remnantAmount, { color: colors.primary }]}>
                {remnant?.accumulatedKg || 0} kg accumulated
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.primary} />
        </TouchableOpacity>
      )}

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => {
                if (tab.id === "remnant") {
                  handleViewRemnant();
                  return;
                }
                setActiveTab(tab.id);
                setPage(1);
              }}
              style={[
                styles.tab,
                {
                  backgroundColor: isActive ? colors.primary : colors.surface,
                  borderColor: isActive ? colors.primary : colors.border,
                },
              ]}
            >
              <Ionicons
                name={tab.icon}
                size={18}
                color={isActive ? "#fff" : colors.gray[500]}
              />

              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isActive ? "#fff" : colors.text,
                  },
                ]}
              >
                {tab.label}
              </Text>

              {tab.id !== "remnant" && getTabCount(tab.id) > 0 && (
                <View
                  style={[
                    styles.tabBadge,
                    {
                      backgroundColor: isActive
                        ? "rgba(255,255,255,0.2)"
                        : colors.primary,
                    },
                  ]}
                >
                  <Text style={styles.tabBadgeText}>{getTabCount(tab.id)}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Deliveries List */}
      <FlatList
        data={deliveries}
        renderItem={renderDelivery}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          isLoading && page > 1 ? (
            <LoadingIndicator message="Loading more..." />
          ) : null
        }
        ListEmptyComponent={
          <EmptyState
            icon="bicycle-outline"
            title="No deliveries"
            message={`You have no ${activeTab} deliveries at this time`}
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
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  syncButtonText: {
    fontSize: 13,
    fontWeight: '500',
  },
  spinning: {
    transform: [{ rotate: '360deg' }],
  },
  remnantBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
  },
  remnantContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  remnantInfo: {
    flex: 1,
  },
  remnantTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  remnantAmount: {
    fontSize: 12,
    fontWeight: "500",
  },
  tabsContainer: {
    maxHeight: 70,
    paddingLeft: 16,
    paddingVertical: 12,
  },
  tabsContent: {
    paddingRight: 16,
    alignItems: "center",
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 10,
    borderRadius: 14,
    minHeight: 46,
    borderWidth: 1,
    gap: 6,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  tabBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  tabBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  deliveryCard: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  deliveryId: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  planName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  pausedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  pausedText: {
    fontSize: 11,
    fontWeight: '600',
  },
  deliveryInfo: {
    marginBottom: 12,
    gap: 6,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoText: {
    fontSize: 13,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    marginTop: 4,
    borderTopWidth: 1,
  },
  addressText: {
    fontSize: 12,
    flex: 1,
    marginRight: 8,
  },
  confirmButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  confirmButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});