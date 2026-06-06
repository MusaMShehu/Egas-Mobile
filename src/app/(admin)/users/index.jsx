// app/(admin)/users/index.jsx
import { useState } from 'react';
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
import { useAdminUsers } from '../../../hooks/useAdmin';
import Card from '../../../components/common/Card';
import Avatar from '../../../components/common/Avatar';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatDate } from '../../../utils/formatting';

export default function UserManagement() {
  const router = useRouter();
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useAdminUsers({
    page,
    limit: 20,
    search: search || undefined,
  });

  const users = data?.data || [];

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

  const renderUser = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/(admin)/users/${item._id}`)}>
      <Card style={styles.userCard}>
        <View style={styles.userRow}>
          <Avatar
            source={item.profileImage?.url}
            name={`${item.firstName} ${item.lastName}`}
            size={50}
          />
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: colors.text }]}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
              {item.email}
            </Text>
            <Text style={[styles.userPhone, { color: colors.gray[400] }]}>
              {item.phone || 'No phone'}
            </Text>
          </View>
          <View style={styles.userStatus}>
            <StatusBadge status={item.isActive ? 'active' : 'inactive'} size="sm" />
            <Text style={[styles.userRole, { color: colors.gray[400], marginTop: 4 }]}>
              {item.role}
            </Text>
          </View>
        </View>
        <View style={[styles.userFooter, { borderTopColor: colors.border }]}>
          <Text style={[styles.userDate, { color: colors.gray[400] }]}>
            Joined: {formatDate(item.createdAt)}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Users Management</Text>
        
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={20} color={colors.gray[400]} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search users by name or email..."
            placeholderTextColor={colors.gray[400]}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={20} color={colors.gray[400]} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={64} color={colors.gray[400]} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No users found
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
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  userCard: {
    marginBottom: 12,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 13,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 12,
  },
  userStatus: {
    alignItems: 'flex-end',
  },
  userRole: {
    fontSize: 11,
    textTransform: 'capitalize',
  },
  userFooter: {
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
  },
  userDate: {
    fontSize: 11,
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