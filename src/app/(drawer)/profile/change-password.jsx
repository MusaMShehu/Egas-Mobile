// app/(tabs)/profile/change-password.jsx
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useChangePassword } from '../../../hooks/useAuth';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import Header from '../../../components/common/Header';

export default function ChangePassword() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const changePassword = useChangePassword();
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!currentPassword) newErrors.currentPassword = 'Current password is required';
    if (!newPassword) newErrors.newPassword = 'New password is required';
    else if (newPassword.length < 8) newErrors.newPassword = 'Minimum 8 characters';
    else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(newPassword)) {
      newErrors.newPassword = 'Must contain uppercase, lowercase, number, and special character';
    }
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm password';
    else if (newPassword !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    changePassword.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          showToast('Password changed successfully', 'success');
          router.back();
        },
        onError: (err) => {
          showToast(err.response?.data?.message || 'Failed to change password', 'error');
        },
      }
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Change Password" showBack={true} />
      <View style={styles.content}>
        <Card style={styles.formCard}>
          <Input
            label="Current Password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Enter your current password"
            secureTextEntry={!showCurrent}
            leftIcon="lock-closed-outline"
            rightIcon={showCurrent ? "eye-off-outline" : "eye-outline"}
            onRightIconPress={() => setShowCurrent(!showCurrent)}
            error={errors.currentPassword}
          />
          
          <Input
            label="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Enter new password"
            secureTextEntry={!showNew}
            leftIcon="lock-closed-outline"
            rightIcon={showNew ? "eye-off-outline" : "eye-outline"}
            onRightIconPress={() => setShowNew(!showNew)}
            error={errors.newPassword}
          />
          
          <Input
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm your new password"
            secureTextEntry={!showConfirm}
            leftIcon="lock-closed-outline"
            rightIcon={showConfirm ? "eye-off-outline" : "eye-outline"}
            onRightIconPress={() => setShowConfirm(!showConfirm)}
            error={errors.confirmPassword}
          />
        </Card>

        <Button
          title="Update Password"
          onPress={handleSubmit}
          loading={changePassword.isPending}
          fullWidth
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
    padding: 16,
    paddingBottom: 40,
  },
  formCard: {
    marginBottom: 24,
  },
});