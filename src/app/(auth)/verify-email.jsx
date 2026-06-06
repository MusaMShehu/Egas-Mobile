// app/(auth)/verify-email.jsx
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';
import { authAPI } from '../../api/endpoints';
import Button from '../../components/common/Button';

export default function VerifyEmail() {
  const { token, userId } = useLocalSearchParams();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('Verifying your email...');

  useEffect(() => {
    if (token && userId) {
      verifyEmail();
    } else {
      setStatus('error');
      setMessage('Invalid verification link.');
    }
  }, [token, userId]);

  const verifyEmail = async () => {
    try {
      await authAPI.verifyEmail(token, userId);
      setStatus('success');
      setMessage('Your email has been verified successfully!');
      showToast('Email verified successfully!', 'success');
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.message || 'Email verification failed. The link may have expired.');
      showToast(error.response?.data?.message || 'Verification failed', 'error');
    }
  };

  const renderIcon = () => {
    switch (status) {
      case 'verifying':
        return <ActivityIndicator size="large" color={colors.primary} />;
      case 'success':
        return (
          <View style={[styles.iconCircle, { backgroundColor: colors.success + '20' }]}>
            <Ionicons name="checkmark-circle" size={64} color={colors.success} />
          </View>
        );
      case 'error':
        return (
          <View style={[styles.iconCircle, { backgroundColor: colors.error + '20' }]}>
            <Ionicons name="close-circle" size={64} color={colors.error} />
          </View>
        );
      default:
        return (
          <View style={[styles.iconCircle, { backgroundColor: colors.gray[200] }]}>
            <Ionicons name="mail-outline" size={64} color={colors.gray[400]} />
          </View>
        );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <View style={styles.iconContainer}>
          {renderIcon()}
        </View>

        <Text style={[styles.title, { color: colors.text }]}>
          {status === 'verifying' ? 'Verifying...' : status === 'success' ? 'Verified!' : 'Verification Failed'}
        </Text>

        <Text style={[styles.message, { color: colors.textSecondary }]}>
          {message}
        </Text>

        {status === 'success' && (
          <Link href="/(auth)/login" asChild>
            <Button title="Go to Login" fullWidth />
          </Link>
        )}

        {status === 'error' && (
          <Link href="/(auth)/login" asChild>
            <Button title="Back to Login" variant="outline" fullWidth />
          </Link>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  iconContainer: {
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
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
});