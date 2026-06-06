// components/delivery/RemnantCard.jsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useRouter } from 'expo-router';

export default function RemnantCard({ remnant, compact = false }) {
  const { colors } = useTheme();
  const router = useRouter();

  if (!remnant || remnant.accumulatedKg === 0) return null;

  const canRequest = remnant.accumulatedKg >= 6 && remnant.customerConfirmation?.confirmed;

  if (compact) {
    return (
      <TouchableOpacity
        onPress={() => router.push('/(tabs)/delivery/remnant')}
        style={[styles.compactContainer, { backgroundColor: colors.primary + '10' }]}
      >
        <View style={styles.compactContent}>
          <Ionicons name="cube-outline" size={20} color={colors.primary} />
          <Text style={[styles.compactText, { color: colors.text }]}>
            {remnant.accumulatedKg} kg remnant available
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.primary} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="cube-outline" size={24} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Remnant Gas</Text>
      </View>

      <View style={styles.amountContainer}>
        <Text style={[styles.amountLabel, { color: colors.textSecondary }]}>Accumulated</Text>
        <Text style={[styles.amountValue, { color: colors.primary }]}>
          {remnant.accumulatedKg} kg
        </Text>
      </View>

      {remnant.pendingConfirmationCount > 0 && (
        <View style={[styles.warningContainer, { backgroundColor: colors.warning + '15' }]}>
          <Ionicons name="alert-circle" size={16} color={colors.warning} />
          <Text style={[styles.warningText, { color: colors.warning }]}>
            {remnant.pendingConfirmationCount} pending confirmation(s)
          </Text>
        </View>
      )}

      <TouchableOpacity
        onPress={() => router.push('/(tabs)/delivery/remnant')}
        style={[styles.button, { borderColor: colors.border }]}
      >
        <Text style={[styles.buttonText, { color: colors.primary }]}>
          {canRequest ? 'Request Delivery' : 'View Details'}
        </Text>
        <Ionicons name="arrow-forward" size={16} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  compactContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  compactText: {
    fontSize: 14,
    fontWeight: '500',
  },
  container: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2E8B57',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  amountContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
  },
  warningText: {
    fontSize: 12,
    fontWeight: '500',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});