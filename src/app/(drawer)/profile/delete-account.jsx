// app/(tabs)/profile/delete-account.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useDeleteAccount } from '../../../hooks/useAuth';
import Button from '../../../components/common/Button';
import Header from '../../../components/common/Header';

export default function DeleteAccount() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const deleteAccount = useDeleteAccount();

  const handleDelete = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your account, including all data. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete My Account',
          style: 'destructive',
          onPress: () => {
            deleteAccount.mutate(null, {
              onSuccess: () => {
                showToast('Your account has been deleted', 'success');
                // Navigation will be handled by auth store
              },
              onError: (err) => {
                showToast(err.response?.data?.message || 'Failed to delete account', 'error');
              },
            });
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Delete Account" showBack={true} />
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={[styles.iconCircle, { backgroundColor: colors.error + '20' }]}>
            <Ionicons name="trash-outline" size={60} color={colors.error} />
          </View>
        </View>
        
        <Text style={[styles.title, { color: colors.text }]}>Delete Account</Text>
        
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          This action is permanent and cannot be undone. All your data including orders, 
          subscriptions, and wallet balance will be permanently deleted.
        </Text>
        
        <View style={styles.warningBox}>
          <Ionicons name="warning-outline" size={20} color={colors.warning} />
          <Text style={[styles.warningText, { color: colors.warning }]}>
            This action cannot be reversed
          </Text>
        </View>

        <Button
          title="Delete My Account"
          variant="danger"
          onPress={handleDelete}
          loading={deleteAccount.isPending}
          fullWidth
          style={styles.deleteButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 32,
  },
  warningText: {
    fontSize: 14,
    fontWeight: '500',
  },
  deleteButton: {
    marginTop: 8,
  },
});