// components/common/StatusBadge.jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

const STATUS_CONFIG = {
  // Order statuses
  pending: { label: 'Pending', color: '#F59E0B', bg: '#FEF3C7' },
  processing: { label: 'Processing', color: '#3B82F6', bg: '#DBEAFE' },
  confirmed: { label: 'Confirmed', color: '#10B981', bg: '#D1FAE5' },
  preparing: { label: 'Preparing', color: '#8B5CF6', bg: '#EDE9FE' },
  out_for_delivery: { label: 'Out for Delivery', color: '#F59E0B', bg: '#FEF3C7' },
  delivered: { label: 'Delivered', color: '#10B981', bg: '#D1FAE5' },
  cancelled: { label: 'Cancelled', color: '#EF4444', bg: '#FEE2E2' },
  
  // Subscription statuses
  active: { label: 'Active', color: '#10B981', bg: '#D1FAE5' },
  paused: { label: 'Paused', color: '#F59E0B', bg: '#FEF3C7' },
  expired: { label: 'Expired', color: '#6B7280', bg: '#F3F4F6' },
  
  // Payment statuses
  paid: { label: 'Paid', color: '#10B981', bg: '#D1FAE5' },
  failed: { label: 'Failed', color: '#EF4444', bg: '#FEE2E2' },
  refunded: { label: 'Refunded', color: '#6B7280', bg: '#F3F4F6' },
};

export default function StatusBadge({ status, size = 'md' }) {
  const config = STATUS_CONFIG[status?.toLowerCase()] || { 
    label: status || 'Unknown', 
    color: '#6B7280', 
    bg: '#F3F4F6' 
  };
  
  const getPadding = () => {
    switch (size) {
      case 'sm': return { paddingHorizontal: 8, paddingVertical: 2 };
      case 'lg': return { paddingHorizontal: 14, paddingVertical: 6 };
      default: return { paddingHorizontal: 10, paddingVertical: 4 };
    }
  };
  
  const getFontSize = () => {
    switch (size) {
      case 'sm': return 10;
      case 'lg': return 14;
      default: return 12;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: config.bg }, getPadding()]}>
      <Text style={[styles.text, { color: config.color, fontSize: getFontSize() }]}>
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '500',
  },
});