// app/(tabs)/profile/preferences.jsx
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useProfile, useUpdatePreferences } from '../../../hooks/useAuth';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import Header from '../../../components/common/Header';

export default function NotificationPreferences() {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: profile, isLoading } = useProfile();
  const mutation = useUpdatePreferences();
  
  const [preferences, setPreferences] = useState({
    orderUpdates: true,
    deliveryNotifications: true,
    promotionalOffers: false,
    newsletter: false,
  });

  useEffect(() => {
    if (profile?.notificationPreferences) {
      setPreferences(profile.notificationPreferences);
    }
  }, [profile]);

  if (isLoading) return <LoadingIndicator fullScreen />;

  const handleSave = () => {
    mutation.mutate(preferences, {
      onSuccess: () => {
        showToast('Preferences updated successfully', 'success');
      },
      onError: (error) => {
        showToast(error.response?.data?.message || 'Failed to update preferences', 'error');
      },
    });
  };

  const PreferenceItem = ({ title, description, value, onValueChange }) => (
    <View style={[styles.preferenceItem, { borderBottomColor: colors.border }]}>
      <View style={styles.preferenceInfo}>
        <Text style={[styles.preferenceTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.preferenceDescription, { color: colors.textSecondary }]}>
          {description}
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.gray[300], true: colors.primary + '80' }}
        thumbColor={value ? colors.primary : colors.gray[400]}
      />
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Notification Preferences" showBack={true} />
      <View style={styles.content}>
        <Text style={[styles.headerText, { color: colors.textSecondary }]}>
          Manage how you receive notifications
        </Text>

        <Card style={styles.preferencesCard}>
          <PreferenceItem
            title="Order Updates"
            description="Get notified about your order status changes"
            value={preferences.orderUpdates}
            onValueChange={(value) => setPreferences(prev => ({ ...prev, orderUpdates: value }))}
          />
          
          <PreferenceItem
            title="Delivery Notifications"
            description="Receive alerts when your delivery is on the way"
            value={preferences.deliveryNotifications}
            onValueChange={(value) => setPreferences(prev => ({ ...prev, deliveryNotifications: value }))}
          />
          
          <PreferenceItem
            title="Promotional Offers"
            description="Receive special offers and discounts"
            value={preferences.promotionalOffers}
            onValueChange={(value) => setPreferences(prev => ({ ...prev, promotionalOffers: value }))}
          />
          
          <PreferenceItem
            title="Newsletter"
            description="Get our monthly newsletter with tips and updates"
            value={preferences.newsletter}
            onValueChange={(value) => setPreferences(prev => ({ ...prev, newsletter: value }))}
          />
        </Card>

        <Button
          title="Save Preferences"
          onPress={handleSave}
          loading={mutation.isPending}
          fullWidth
        />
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
  headerText: {
    fontSize: 14,
    marginBottom: 16,
  },
  preferencesCard: {
    marginBottom: 24,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  preferenceInfo: {
    flex: 1,
    marginRight: 16,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  preferenceDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
});