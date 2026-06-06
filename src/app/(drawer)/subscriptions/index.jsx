// // app/(tabs)/subscriptions/index.jsx
// import { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   RefreshControl,
//   StyleSheet,
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useTheme } from '../../../contexts/ThemeContext';
// import { useMySubscriptions } from '../../../hooks/useSubscriptions';
// import Card from '../../../components/common/Card';
// import LoadingIndicator from '../../../components/common/LoadingIndicator';
// import EmptyState from '../../../components/common/EmptyState';
// import Button from '../../../components/common/Button';
// import StatusBadge from '../../../components/common/StatusBadge';
// import { formatCurrency, formatDate } from '../../../utils/formatting';

// export default function Subscriptions() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { data: subscriptions, isLoading, refetch } = useMySubscriptions();
//   const [refreshing, setRefreshing] = useState(false);

//   const onRefresh = useCallback(async () => {
//     setRefreshing(true);
//     await refetch();
//     setRefreshing(false);
//   }, [refetch]);

//   if (isLoading) return <LoadingIndicator fullScreen />;

//   const renderSubscription = ({ item }) => (
//     <TouchableOpacity onPress={() => router.push(`/(tabs)/subscriptions/${item._id}`)}>
//       <Card style={styles.subscriptionCard}>
//         <View style={styles.cardHeader}>
//           <View style={styles.cardHeaderLeft}>
//             <Text style={[styles.planName, { color: colors.text }]}>{item.planName}</Text>
//             <Text style={[styles.planDetails, { color: colors.textSecondary }]}>
//               {item.size} - {item.frequency}
//             </Text>
//           </View>
//           <StatusBadge status={item.status} size="sm" />
//         </View>
        
//         <Text style={[styles.planPrice, { color: colors.primary }]}>
//           {formatCurrency(item.price)}
//         </Text>
        
//         <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
//           <View>
//             <Text style={[styles.dateRange, { color: colors.gray[400] }]}>
//               {formatDate(item.startDate)} → {formatDate(item.endDate)}
//             </Text>
//             <Text style={[styles.period, { color: colors.gray[400] }]}>
//               {item.subscriptionPeriod} month(s)
//             </Text>
//           </View>
//           <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
//         </View>
//       </Card>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={[styles.container, { backgroundColor: colors.background }]}>
//       <FlatList
//         data={subscriptions}
//         renderItem={renderSubscription}
//         keyExtractor={item => item._id}
//         contentContainerStyle={styles.listContent}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
//         }
//         ListHeaderComponent={
//           <View style={styles.header}>
//             <Button
//               title="New Subscription"
//               onPress={() => router.push('/(tabs)/subscriptions/create')}
//               icon="add-outline"
//               fullWidth
//             />
//           </View>
//         }
//         ListEmptyComponent={
//           <EmptyState
//             icon="calendar-outline"
//             title="No subscriptions"
//             message="Create a subscription for regular gas deliveries"
//             actionTitle="Create Subscription"
//             onAction={() => router.push('/(tabs)/subscriptions/create')}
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
//   listContent: {
//     paddingVertical: 12,
//     flexGrow: 1,
//   },
//   header: {
//     paddingHorizontal: 16,
//     marginBottom: 16,
//   },
//   subscriptionCard: {
//     marginHorizontal: 16,
//     marginBottom: 12,
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: 12,
//   },
//   cardHeaderLeft: {
//     flex: 1,
//   },
//   planName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   planDetails: {
//     fontSize: 14,
//   },
//   planPrice: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 12,
//   },
//   cardFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingTop: 12,
//     marginTop: 4,
//     borderTopWidth: 1,
//   },
//   dateRange: {
//     fontSize: 12,
//   },
//   period: {
//     fontSize: 12,
//     marginTop: 2,
//   },
// });























// app/(tabs)/subscriptions/index.jsx
import { useState, useCallback } from 'react';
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
import { useMySubscriptions } from '../../../hooks/useSubscriptions';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import EmptyState from '../../../components/common/EmptyState';
import Button from '../../../components/common/Button';
import StatusBadge from '../../../components/common/StatusBadge';
import Header from '../../../components/common/Header';
import { formatCurrency, formatDate } from '../../../utils/formatting';

export default function Subscriptions() {
  const router = useRouter();
  const { colors } = useTheme();
  const { data: subscriptions, isLoading, refetch } = useMySubscriptions();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading) return <LoadingIndicator fullScreen />;

  const renderSubscription = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/subscriptions/${item._id}`)}>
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
            <Text style={[styles.period, { color: colors.gray[400] }]}>
              {item.subscriptionPeriod} month(s)
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    
    <View style={[styles.container, { backgroundColor: colors.background }]}>

      <Header
        title="Subscriptions"
        showMenu={true}
        rightComponent={
          <TouchableOpacity onPress={() => router.push('/subscriptions/plans')}>
            <Ionicons name="add-circle-outline" size={28} color={colors.primary} />
          </TouchableOpacity>
        }
      />
      
      <FlatList
        data={subscriptions}
        renderItem={renderSubscription}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Button
              title="New Subscription"
              onPress={() => router.push('/subscriptions/plans')}
              icon="add-outline"
              fullWidth
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="calendar-outline"
            title="No subscriptions"
            message="Create a subscription for regular gas deliveries"
            actionTitle="Browse Plans"
            onAction={() => router.push('/subscriptions/plans')}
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
  listContent: {
    paddingVertical: 12,
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  subscriptionCard: {
    marginHorizontal: 16,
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
    fontSize: 14,
  },
  planPrice: {
    fontSize: 20,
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
    fontSize: 12,
  },
  period: {
    fontSize: 12,
    marginTop: 2,
  },
});