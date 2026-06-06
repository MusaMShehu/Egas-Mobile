// app/(tabs)/profile/settings.jsx
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Share,
  Platform,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { settingsAPI } from '../../../api/endpoints';
import useAuthStore from '../../../stores/authStore';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import Divider from '../../../components/common/Divider';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../../../components/common/Header';

export default function Settings() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);

  // Settings State
  const [settings, setSettings] = useState({
    language: 'english',
    theme: 'light',
    notifications: {
      email: true,
      sms: true,
      push: false,
      orderUpdates: true,
      deliveryNotifications: true,
      promotionalOffers: false,
      newsletter: false,
    },
    privacy: {
      profileVisibility: 'private',
      dataSharing: false,
      locationSharing: true,
      personalizedAds: false,
    },
    security: {
      twoFactor: false,
      loginAlerts: true,
      sessionTimeout: 30,
      biometricAuth: false,
    },
    display: {
      currency: 'NGN',
      dateFormat: 'DD/MM/YYYY',
      timeFormat: '12h',
    },
  });

  // Load settings
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      
      try {
        const response = await settingsAPI.getSettings();
        if (response.data?.data) {
          setSettings(prev => ({ ...prev, ...response.data.data }));
        }
      } catch (apiError) {
        console.log('API settings not available, using local');
      }
      
      const localSettings = await AsyncStorage.getItem('user_settings');
      if (localSettings) {
        setSettings(prev => ({ ...prev, ...JSON.parse(localSettings) }));
      }
      
      if (user?.notificationPreferences) {
        setSettings(prev => ({
          ...prev,
          notifications: { ...prev.notifications, ...user.notificationPreferences },
        }));
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    try {
      setSaving(true);
      
      await AsyncStorage.setItem('user_settings', JSON.stringify(settings));
      
      try {
        await settingsAPI.updateSettings({
          notifications: settings.notifications,
          privacy: settings.privacy,
          security: settings.security,
          language: settings.language,
        });
        showToast('Settings saved successfully', 'success');
      } catch (apiError) {
        showToast('Settings saved locally', 'success');
      }
    } catch (error) {
      showToast('Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object'
        ? { ...prev[section], [key]: value }
        : value,
    }));
  };

  const handleExportData = async () => {
    try {
      setExporting(true);
      
      const response = await settingsAPI.exportData();
      const data = response.data?.data || response.data;
      
      const jsonString = JSON.stringify(data, null, 2);
      const fileName = `egas_data_${Date.now()}.json`;
      const filePath = `${FileSystem.documentDirectory}${fileName}`;
      
      await FileSystem.writeAsStringAsync(filePath, jsonString);
      
      if (Platform.OS === 'ios' || Platform.OS === 'android') {
        await Sharing.shareAsync(filePath, {
          mimeType: 'application/json',
          dialogTitle: 'Export Your Data',
          UTI: 'public.json',
        });
      } else {
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
      }
      
      showToast('Data exported successfully', 'success');
    } catch (error) {
      showToast('Failed to export data', 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleClearCache = async () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all locally stored data. You will need to login again.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              const keys = await AsyncStorage.getAllKeys();
              const excludeKeys = ['auth-storage', 'app_theme', 'user_settings'];
              const keysToRemove = keys.filter(k => !excludeKeys.includes(k));
              await AsyncStorage.multiRemove(keysToRemove);
              showToast('Cache cleared', 'success');
            } catch (error) {
              showToast('Failed to clear cache', 'error');
            }
          },
        },
      ]
    );
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: 'Check out E-GAS - Your trusted gas delivery service! Download now:',
        url: 'https://egas.com/download',
        title: 'Share E-GAS',
      });
    } catch (error) {
      showToast('Failed to share', 'error');
    }
  };

  const SectionHeader = ({ title }) => (
    <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>
      {title}
    </Text>
  );

  const SettingRow = ({ icon, label, description, children }) => (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={22} color={colors.gray[600]} />
        <View style={styles.settingTextContainer}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
          {description && (
            <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
              {description}
            </Text>
          )}
        </View>
      </View>
      {children}
    </View>
  );

  const SettingSwitch = ({ value, onValueChange }) => (
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: colors.gray[300], true: colors.primary + '80' }}
      thumbColor={value ? colors.primary : colors.gray[400]}
    />
  );

  const SettingChevron = ({ onPress, value }) => (
    <TouchableOpacity onPress={onPress} style={styles.chevronButton}>
      {value && <Text style={[styles.chevronValue, { color: colors.primary }]}>{value}</Text>}
      <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
    </TouchableOpacity>
  );

  if (loading) return <LoadingIndicator fullScreen message="Loading settings..." />;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Settings" showBack={true} />
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          Manage and Customize your app experience
        </Text>
      </View>

      <View style={styles.content}>
        {/* Appearance Section */}
        <SectionHeader title="Appearance" />
        <Card style={styles.sectionCard}>
          <SettingRow icon="globe-outline" label="Language" description="App display language">
            <SettingChevron value={settings.language} />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="moon-outline" label="Dark Mode" description="Switch to dark theme">
            <SettingSwitch
              value={settings.theme === 'dark'}
              onValueChange={(v) => updateSetting('theme', '', v ? 'dark' : 'light')}
            />
          </SettingRow>
        </Card>

        {/* Notifications Section */}
        <SectionHeader title="Notifications" />
        <Card style={styles.sectionCard}>
          <SettingRow icon="notifications-outline" label="Push Notifications" description="Receive push notifications">
            <SettingSwitch
              value={settings.notifications.push}
              onValueChange={(v) => updateSetting('notifications', 'push', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="mail-outline" label="Email Notifications" description="Receive email updates">
            <SettingSwitch
              value={settings.notifications.email}
              onValueChange={(v) => updateSetting('notifications', 'email', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="chatbubble-outline" label="SMS Notifications" description="Receive text messages">
            <SettingSwitch
              value={settings.notifications.sms}
              onValueChange={(v) => updateSetting('notifications', 'sms', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="cube-outline" label="Order Updates" description="Order status notifications">
            <SettingSwitch
              value={settings.notifications.orderUpdates}
              onValueChange={(v) => updateSetting('notifications', 'orderUpdates', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="bicycle-outline" label="Delivery Updates" description="Delivery status notifications">
            <SettingSwitch
              value={settings.notifications.deliveryNotifications}
              onValueChange={(v) => updateSetting('notifications', 'deliveryNotifications', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="pricetag-outline" label="Promotional Offers" description="Special deals and discounts">
            <SettingSwitch
              value={settings.notifications.promotionalOffers}
              onValueChange={(v) => updateSetting('notifications', 'promotionalOffers', v)}
            />
          </SettingRow>
        </Card>

        {/* Privacy Section */}
        <SectionHeader title="Privacy" />
        <Card style={styles.sectionCard}>
          <SettingRow icon="eye-outline" label="Profile Visibility" description="Who can see your profile">
            <SettingChevron value={settings.privacy.profileVisibility} />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="wifi-outline" label="Data Sharing" description="Share usage data to improve app">
            <SettingSwitch
              value={settings.privacy.dataSharing}
              onValueChange={(v) => updateSetting('privacy', 'dataSharing', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="location-outline" label="Location Sharing" description="Allow location for deliveries">
            <SettingSwitch
              value={settings.privacy.locationSharing}
              onValueChange={(v) => updateSetting('privacy', 'locationSharing', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="megaphone-outline" label="Personalized Ads" description="Show relevant advertisements">
            <SettingSwitch
              value={settings.privacy.personalizedAds}
              onValueChange={(v) => updateSetting('privacy', 'personalizedAds', v)}
            />
          </SettingRow>
        </Card>

        {/* Security Section */}
        <SectionHeader title="Security" />
        <Card style={styles.sectionCard}>
          <SettingRow icon="shield-outline" label="Two-Factor Authentication" description="Add extra security layer">
            <SettingSwitch
              value={settings.security.twoFactor}
              onValueChange={(v) => updateSetting('security', 'twoFactor', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="notifications-outline" label="Login Alerts" description="Get notified of new logins">
            <SettingSwitch
              value={settings.security.loginAlerts}
              onValueChange={(v) => updateSetting('security', 'loginAlerts', v)}
            />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="time-outline" label="Session Timeout" description={`Auto logout after ${settings.security.sessionTimeout} min`}>
            <SettingChevron />
          </SettingRow>
          <Divider marginVertical={0} />
          <SettingRow icon="fingerprint-outline" label="Biometric Auth" description="Use fingerprint or face ID">
            <SettingSwitch
              value={settings.security.biometricAuth}
              onValueChange={(v) => updateSetting('security', 'biometricAuth', v)}
            />
          </SettingRow>
        </Card>

        {/* Data & Storage Section */}
        <SectionHeader title="Data & Storage" />
        <Card style={styles.sectionCard}>
          <TouchableOpacity onPress={handleExportData} style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="download-outline" size={22} color={colors.gray[600]} />
              <View style={styles.settingTextContainer}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>Export Data</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Download your personal data
                </Text>
              </View>
            </View>
            {exporting ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
            )}
          </TouchableOpacity>
          <Divider marginVertical={0} />
          <TouchableOpacity onPress={handleClearCache} style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="trash-outline" size={22} color={colors.error} />
              <View style={styles.settingTextContainer}>
                <Text style={[styles.settingLabel, { color: colors.error }]}>Clear Cache</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Remove temporary data
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </Card>

        {/* About Section */}
        <SectionHeader title="About" />
        <Card style={styles.sectionCard}>
          <View style={styles.settingRow}>
            <Text style={[styles.aboutText, { color: colors.text }]}>Version</Text>
            <Text style={[styles.aboutValue, { color: colors.textSecondary }]}>1.0.0</Text>
          </View>
          <Divider marginVertical={0} />
          <TouchableOpacity style={styles.settingRow} onPress={() => {}}>
            <Text style={[styles.aboutText, { color: colors.text }]}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
          </TouchableOpacity>
          <Divider marginVertical={0} />
          <TouchableOpacity style={styles.settingRow} onPress={() => {}}>
            <Text style={[styles.aboutText, { color: colors.text }]}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
          </TouchableOpacity>
          <Divider marginVertical={0} />
          <TouchableOpacity style={styles.settingRow} onPress={handleShareApp}>
            <Text style={[styles.aboutText, { color: colors.text }]}>Share App</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
          </TouchableOpacity>
          <Divider marginVertical={0} />
          <TouchableOpacity style={styles.settingRow} onPress={() => {}}>
            <Text style={[styles.aboutText, { color: colors.text }]}>Open Source Licenses</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
          </TouchableOpacity>
        </Card>

        {/* Save Button */}
        <Button
          title="Save Settings"
          onPress={saveSettings}
          loading={saving}
          fullWidth
          style={styles.saveButton}
        />
      </View>
    </ScrollView>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginTop: 16,
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    marginBottom: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
  },
  chevronButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chevronValue: {
    fontSize: 14,
    textTransform: 'capitalize',
  },
  aboutText: {
    fontSize: 16,
  },
  aboutValue: {
    fontSize: 14,
  },
  saveButton: {
    marginTop: 8,
  },
});