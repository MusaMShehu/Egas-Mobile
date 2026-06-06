// components/common/SubscriptionStatusBadge.jsx
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

const SubscriptionStatusBadge = ({ subscription, size = 'sm' }) => {
  const { colors } = useTheme();
  
  if (!subscription) return null;
  
  const { status } = subscription;
  
  const getStatusConfig = () => {
    switch (status) {
      case 'active':
        return {
          label: 'Active',
          color: colors.success,
          icon: 'checkmark-circle',
          bgColor: colors.success + '15',
        };
      case 'paused':
        return {
          label: 'Paused',
          color: colors.warning,
          icon: 'pause-circle',
          bgColor: colors.warning + '15',
        };
      case 'expired':
        return {
          label: 'Expired',
          color: colors.error,
          icon: 'time-outline',
          bgColor: colors.error + '15',
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          color: colors.error,
          icon: 'close-circle',
          bgColor: colors.error + '15',
        };
      case 'pending':
        return {
          label: 'Pending',
          color: colors.info,
          icon: 'time-outline',
          bgColor: colors.info + '15',
        };
      default:
        return {
          label: status || 'Unknown',
          color: colors.gray[500],
          icon: 'help-circle',
          bgColor: colors.gray[100],
        };
    }
  };
  
  const config = getStatusConfig();
  const iconSize = size === 'sm' ? 12 : 14;
  const fontSize = size === 'sm' ? 10 : 12;
  const paddingHorizontal = size === 'sm' ? 6 : 8;
  const paddingVertical = size === 'sm' ? 2 : 4;
  
  return (
    <View style={[
      styles.container,
      {
        backgroundColor: config.bgColor,
        paddingHorizontal,
        paddingVertical,
      }
    ]}>
      <Ionicons name={config.icon} size={iconSize} color={config.color} />
      <Text style={[styles.label, { color: config.color, fontSize }]}>
        Subscription: {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    gap: 4,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
  },
});

export default SubscriptionStatusBadge;