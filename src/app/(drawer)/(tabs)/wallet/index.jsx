// // app/(tabs)/wallet/index.jsx
// import { useState, useCallback } from "react";
// import { View, Text, FlatList, RefreshControl, TouchableOpacity, StyleSheet } from "react-native";
// import { useRouter } from "expo-router";
// import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
// import { useTheme } from "../../../../contexts/ThemeContext";
// import { useWalletBalance, useWalletHistory } from "../../../../hooks/useWallet";
// import Card from "../../../../components/common/Card";
// import LoadingIndicator from "../../../../components/common/LoadingIndicator";
// import Button from "../../../../components/common/Button";
// import Header from "../../../../components/common/Header";
// import { formatCurrency, formatDate } from "../../../../utils/formatting";

// export default function WalletScreen() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const {
//     data: balance,
//     isLoading: balanceLoading,
//     refetch: refetchBalance,
//   } = useWalletBalance();
//   const {
//     data: history,
//     isLoading: historyLoading,
//     refetch: refetchHistory,
//   } = useWalletHistory();
//   const [refreshing, setRefreshing] = useState(false);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await Promise.all([refetchBalance(), refetchHistory()]);
//     setRefreshing(false);
//   }, [refetchBalance, refetchHistory]);

//   if (balanceLoading || historyLoading) return <LoadingIndicator fullScreen />;

//   const transactions = history?.transactions || history?.data || [];

//   const renderTransaction = ({ item }) => {
//     const isCredit = item.type === "Credit" || item.type === "credit";
//     return (
//       <View
//         style={[styles.transactionItem, { borderBottomColor: colors.border }]}
//       >
//         <View style={styles.transactionLeft}>
//           <View
//             style={[
//               styles.transactionIcon,
//               {
//                 backgroundColor: isCredit
//                   ? colors.success + "20"
//                   : colors.error + "20",
//               },
//             ]}
//           >
//             <Ionicons
//               name={isCredit ? "arrow-down" : "arrow-up"}
//               size={18}
//               color={isCredit ? colors.success : colors.error}
//             />
//           </View>
//           <View>
//             <Text
//               style={[styles.transactionDescription, { color: colors.text }]}
//             >
//               {item.description || (isCredit ? "Credit" : "Debit")}
//             </Text>
//             <Text
//               style={[styles.transactionDate, { color: colors.textSecondary }]}
//             >
//               {formatDate(item.createdAt || item.date)}
//             </Text>
//           </View>
//         </View>
//         <Text
//           style={[
//             styles.transactionAmount,
//             { color: isCredit ? colors.success : colors.error },
//           ]}
//         >
//           {isCredit ? "+" : "-"}
//           {formatCurrency(item.amount)}
//         </Text>
//       </View>
//     );
//   };

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header
//         title="My Wallet"
//         showMenu={true}
//         rightComponent={
//           <TouchableOpacity
//             onPress={() => router.push("/(tabs)/wallet/top-up")}>
//             <MaterialCommunityIcons name="wallet-plus-outline" size={28} color={colors.primary} />
//           </TouchableOpacity>
//         }
//       />
//       {/* Balance Card */}
//       <View style={[styles.balanceCard, { backgroundColor: colors.primary }]}>
//         <Text style={styles.balanceLabel}>Wallet Balance</Text>
//         <Text style={styles.balanceAmount}>{formatCurrency(balance)}</Text>
//         <Button
//           title="Top Up Wallet"
//           onPress={() => router.push("/(tabs)/wallet/top-up")}
//           icon="add-outline"
//           variant="secondary"
//           style={styles.topUpButton}
//         />
//       </View>

//       {/* Transactions */}
//       <View style={styles.transactionsContainer}>
//         <Text style={[styles.sectionTitle, { color: colors.text }]}>
//           Transactions
//         </Text>

//         <FlatList
//           data={transactions}
//           renderItem={renderTransaction}
//           keyExtractor={(item, index) => item._id || index.toString()}
//           scrollEnabled={false}
//           ListEmptyComponent={
//             <View style={styles.emptyContainer}>
//               <Ionicons
//                 name="wallet-outline"
//                 size={48}
//                 color={colors.gray[400]}
//               />
//               <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
//                 No transactions yet
//               </Text>
//             </View>
//           }
//         />
//       </View>

//       <RefreshControl
//         refreshing={refreshing}
//         onRefresh={onRefresh}
//         tintColor={colors.primary}
//         colors={[colors.primary]}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   balanceCard: {
//     margin: 16,
//     padding: 24,
//     borderRadius: 20,
//     alignItems: "center",
//   },
//   balanceLabel: {
//     fontSize: 14,
//     color: "rgba(255,255,255,0.8)",
//     marginBottom: 8,
//   },
//   balanceAmount: {
//     fontSize: 36,
//     fontWeight: "bold",
//     color: "#fff",
//     marginBottom: 16,
//   },
//   topUpButton: {
//     backgroundColor: "rgba(255,255,255,0.2)",
//   },
//   transactionsContainer: {
//     flex: 1,
//     paddingHorizontal: 16,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 12,
//   },
//   transactionItem: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//   },
//   transactionLeft: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 12,
//   },
//   transactionIcon: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   transactionDescription: {
//     fontSize: 14,
//     fontWeight: "500",
//   },
//   transactionDate: {
//     fontSize: 12,
//     marginTop: 2,
//   },
//   transactionAmount: {
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   emptyContainer: {
//     alignItems: "center",
//     paddingVertical: 40,
//   },
//   emptyText: {
//     fontSize: 14,
//     marginTop: 12,
//   },
// });



















// app/(tabs)/wallet/index.jsx
import { useState, useCallback } from "react";
import { 
  View, Text, RefreshControl, TouchableOpacity, 
  StyleSheet, ScrollView, ActivityIndicator 
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../../../contexts/ThemeContext";
import { useWalletBalance, useWalletHistory } from "../../../../hooks/useWallet";
import Header from "../../../../components/common/Header";
import { formatCurrency, formatDate } from "../../../../utils/formatting";

// Skeleton Components
const BalanceSkeleton = () => {
  const { colors } = useTheme();
  return (
    <View style={[styles.balanceCard, { backgroundColor: colors.primary + '80' }]}>
      <View style={[styles.skeletonText, { width: 100, height: 14, marginBottom: 8 }]} />
      <View style={[styles.skeletonAmount, { width: 150, height: 40, marginBottom: 20 }]} />
      <View style={[styles.skeletonButton, { width: 120, height: 36 }]} />
    </View>
  );
};

const TransactionSkeleton = () => {
  const { colors } = useTheme();
  return (
    <View style={[styles.transactionItem, { borderBottomColor: colors.border }]}>
      <View style={styles.transactionLeft}>
        <View style={[styles.skeletonIcon, { backgroundColor: colors.border }]} />
        <View style={styles.transactionInfo}>
          <View style={[styles.skeletonText, { width: 120, height: 14, marginBottom: 6 }]} />
          <View style={[styles.skeletonText, { width: 80, height: 10 }]} />
        </View>
      </View>
      <View style={[styles.skeletonText, { width: 70, height: 16 }]} />
    </View>
  );
};

export default function WalletScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  
  const { 
    data: balance, 
    isLoading: balanceLoading, 
    refetch: refetchBalance 
  } = useWalletBalance();
  
  const { 
    data: historyData, 
    isLoading: historyLoading, 
    refetch: refetchHistory,
    isFetching: isFetchingMore
  } = useWalletHistory(page);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setPage(1);
    await Promise.all([refetchBalance(), refetchHistory()]);
    setRefreshing(false);
  }, [refetchBalance, refetchHistory]);

  const loadMore = () => {
    if (historyData?.pagination?.hasNext && !isFetchingMore) {
      setPage(prev => prev + 1);
    }
  };

  const isLoading = balanceLoading || (historyLoading && page === 1);
  const transactions = historyData?.data || [];
  const pagination = historyData?.pagination;

  const renderTransaction = ({ item }) => {
    const isCredit = item.type === 'topup' || item.type === 'credit';
    const amount = item.amount || 0;
    const description = item.description || (isCredit ? 'Wallet Top-up' : 'Subscription Payment');
    const date = item.createdAt;
    const reference = item.reference;
    const status = item.status;
    
    const isPending = status === 'pending';
    const isFailed = status === 'failed';
    
    let statusColor = colors.textSecondary;
    if (isPending) statusColor = colors.warning;
    if (isFailed) statusColor = colors.error;
    
    return (
      <View key={item._id} style={[styles.transactionItem, { borderBottomColor: colors.border }]}>
        <View style={styles.transactionLeft}>
          <View style={[styles.transactionIcon, { backgroundColor: isCredit && !isFailed ? colors.success + "20" : colors.error + "20" }]}>
            <Ionicons name={isCredit && !isFailed ? "arrow-down" : "arrow-up"} size={18} color={isCredit && !isFailed ? colors.success : colors.error} />
          </View>
          <View style={styles.transactionInfo}>
            <Text style={[styles.transactionDescription, { color: colors.text }]} numberOfLines={1}>
              {description}
            </Text>
            <Text style={[styles.transactionDate, { color: colors.textSecondary }]}>
              {formatDate(date)}
            </Text>
            {reference && (
              <Text style={[styles.transactionRef, { color: colors.textSecondary }]} numberOfLines={1}>
                Ref: {reference.slice(-8)}
              </Text>
            )}
          </View>
        </View>
        <View style={styles.transactionRight}>
          {status && status !== 'completed' && status !== 'success' && (
            <Text style={[styles.transactionStatus, { color: statusColor }]}>
              {status}
            </Text>
          )}
          <Text style={[styles.transactionAmount, { color: isCredit && !isFailed ? colors.success : colors.error }]}>
            {isCredit && !isFailed ? "+" : "-"}{formatCurrency(amount)}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="My Wallet"
        showMenu={true}
        rightComponent={
          <TouchableOpacity onPress={() => router.push("/(tabs)/wallet/top-up")} activeOpacity={0.7}>
            <MaterialCommunityIcons name="wallet-plus-outline" size={28} color={colors.primary} />
          </TouchableOpacity>
        }
      />
      
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />
        }
      >
        {/* Balance Card */}
        {isLoading ? (
          <BalanceSkeleton />
        ) : (
          <View style={[styles.balanceCard, { backgroundColor: colors.primary }]}>
            <Text style={styles.balanceLabel}>Wallet Balance</Text>
            <Text style={styles.balanceAmount}>{formatCurrency(balance || 0)}</Text>
            <TouchableOpacity style={styles.topUpButton} onPress={() => router.push("/(tabs)/wallet/top-up")}>
              <Text style={styles.topUpButtonText}>Top Up Wallet</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Transactions Section */}
        <View style={styles.transactionsContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Transaction History</Text>

          {isLoading ? (
            <>
              {[1, 2, 3, 4, 5].map(i => <TransactionSkeleton key={i} />)}
            </>
          ) : transactions.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="wallet-outline" size={48} color={colors.gray?.[400] || '#9CA3AF'} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No transactions yet</Text>
              <Text style={[styles.emptySubText, { color: colors.textSecondary }]}>Top up your wallet to get started</Text>
            </View>
          ) : (
            <>
              {transactions.map(item => renderTransaction({ item }))}
              
              {pagination?.hasNext && (
                <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore} disabled={isFetchingMore}>
                  {isFetchingMore ? (
                    <ActivityIndicator size="small" color={colors.primary} />
                  ) : (
                    <Text style={[styles.loadMoreText, { color: colors.primary }]}>Load More</Text>
                  )}
                </TouchableOpacity>
              )}
              
              {!pagination?.hasNext && transactions.length > 0 && (
                <Text style={[styles.endText, { color: colors.textSecondary }]}>End of transactions</Text>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  balanceCard: { margin: 16, padding: 28, borderRadius: 24, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 6 },
  balanceLabel: { fontSize: 14, color: "rgba(255,255,255,0.8)", marginBottom: 8, letterSpacing: 0.5 },
  balanceAmount: { fontSize: 40, fontWeight: "bold", color: "#fff", marginBottom: 20 },
  topUpButton: { backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 28, paddingVertical: 10, borderRadius: 25 },
  topUpButtonText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  transactionsContainer: { flex: 1, paddingHorizontal: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16, marginTop: 8 },
  transactionItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 14, borderBottomWidth: 1 },
  transactionLeft: { flexDirection: "row", alignItems: "center", flex: 1, gap: 12 },
  transactionIcon: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  transactionInfo: { flex: 1 },
  transactionDescription: { fontSize: 14, fontWeight: "500", marginBottom: 2 },
  transactionDate: { fontSize: 11 },
  transactionRef: { fontSize: 10, marginTop: 2 },
  transactionRight: { alignItems: 'flex-end', gap: 4 },
  transactionStatus: { fontSize: 10, fontWeight: '500', textTransform: 'capitalize' },
  transactionAmount: { fontSize: 16, fontWeight: "600" },
  emptyContainer: { alignItems: "center", paddingVertical: 60 },
  emptyText: { fontSize: 16, marginTop: 12 },
  emptySubText: { fontSize: 13, marginTop: 4 },
  loadMoreButton: { paddingVertical: 16, alignItems: 'center' },
  loadMoreText: { fontSize: 14, fontWeight: '500' },
  endText: { textAlign: 'center', paddingVertical: 16, fontSize: 12 },
  skeletonText: { height: 12, backgroundColor: '#E5E7EB', borderRadius: 4 },
  skeletonAmount: { height: 40, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 8 },
  skeletonButton: { height: 36, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 25 },
  skeletonIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E5E7EB' },
});