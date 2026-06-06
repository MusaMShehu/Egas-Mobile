// app/(admin)/users/[id].jsx
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useAdminUser, useUpdateUser, useDeleteUser } from '../../../hooks/useAdmin';
import Button from '../../../components/common/Button';
import Card from '../../../components/common/Card';
import Avatar from '../../../components/common/Avatar';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatDate } from '../../../utils/formatting';

export default function UserDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: user, isLoading } = useAdminUser(id);
  const updateUser = useUpdateUser();
  const deleteUser = useDeleteUser();

  const handleRoleChange = (newRole) => {
    Alert.alert(
      'Update Role',
      `Change user role to ${newRole}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: () => {
            updateUser.mutate(
              { id, data: { role: newRole } },
              {
                onSuccess: () => showToast('User role updated', 'success'),
                onError: (err) => showToast(err.message, 'error'),
              }
            );
          },
        },
      ]
    );
  };

  const handleToggleStatus = () => {
    const newStatus = !user?.isActive;
    Alert.alert(
      newStatus ? 'Activate User' : 'Deactivate User',
      `Are you sure you want to ${newStatus ? 'activate' : 'deactivate'} this user?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            updateUser.mutate(
              { id, data: { isActive: newStatus } },
              {
                onSuccess: () => showToast(`User ${newStatus ? 'activated' : 'deactivated'}`, 'success'),
                onError: (err) => showToast(err.message, 'error'),
              }
            );
          },
        },
      ]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete User',
      'This action cannot be undone. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteUser.mutate(id, {
              onSuccess: () => {
                showToast('User deleted', 'success');
                router.back();
              },
              onError: (err) => showToast(err.message, 'error'),
            });
          },
        },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!user) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>User not found</Text>
    </View>
  );

  const RoleButton = ({ role, label }) => (
    <TouchableOpacity
      onPress={() => handleRoleChange(role)}
      style={[
        styles.roleButton,
        {
          backgroundColor: user.role === role ? colors.primary : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.roleButtonText,
          { color: user.role === role ? '#fff' : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* User Header */}
        <View style={styles.header}>
          <Avatar
            source={user.profileImage?.secure_url}
            name={`${user.firstName} ${user.lastName}`}
            size={100}
          />
          <Text style={[styles.userName, { color: colors.text }]}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
            {user.email}
          </Text>
          <StatusBadge status={user.isActive ? 'active' : 'inactive'} size="lg" />
        </View>

        {/* User Information */}
        <Card style={styles.infoCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>User Information</Text>
          
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Phone</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>{user.phone || 'N/A'}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Address</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {user.address || 'N/A'}, {user.city || ''}, {user.state || ''}
            </Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Role</Text>
            <View style={styles.roleButtons}>
              <RoleButton role="user" label="User" />
              <RoleButton role="admin" label="Admin" />
              <RoleButton role="delivery" label="Delivery" />
              <RoleButton role="support" label="Support" />
            </View>
          </View>

          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Joined</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>{formatDate(user.createdAt)}</Text>
          </View>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            title={user.isActive ? 'Deactivate' : 'Activate'}
            variant={user.isActive ? 'warning' : 'success'}
            onPress={handleToggleStatus}
            style={styles.actionButton}
          />
          <Button
            title="Delete"
            variant="danger"
            onPress={handleDelete}
            style={styles.actionButton}
          />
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
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 8,
  },
  infoCard: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  infoRow: {
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  roleButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  roleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  roleButtonText: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
  },
});