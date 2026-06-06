// components/delivery/DeliveryStatusTracker.jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

const STATUS_STEPS = [
  { key: 'pending', label: 'Pending', icon: 'time-outline' },
  { key: 'assigned', label: 'Assigned', icon: 'person-outline' },
  { key: 'accepted', label: 'Accepted', icon: 'checkmark-circle-outline' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: 'bicycle-outline' },
  { key: 'delivered', label: 'Delivered', icon: 'home-outline' },
];

export default function DeliveryStatusTracker({ currentStatus, containerStyle }) {
  const { colors } = useTheme();

  const getCurrentIndex = () => {
    const index = STATUS_STEPS.findIndex(step => step.key === currentStatus);
    return index === -1 ? 0 : index;
  };

  const currentIndex = getCurrentIndex();

  return (
    <View style={[styles.container, containerStyle]}>
      {STATUS_STEPS.map((step, index) => {
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;
        
        return (
          <View key={step.key} style={styles.stepContainer}>
            <View style={styles.stepIconContainer}>
              <View
                style={[
                  styles.stepCircle,
                  {
                    backgroundColor: isCompleted ? colors.primary : colors.gray[200],
                    borderColor: isCurrent ? colors.primary : colors.gray[300],
                    borderWidth: isCurrent ? 2 : 1,
                  },
                ]}
              >
                {isCompleted ? (
                  <Ionicons name="checkmark" size={14} color="#fff" />
                ) : (
                  <Ionicons name={step.icon} size={14} color={colors.gray[500]} />
                )}
              </View>
              {index < STATUS_STEPS.length - 1 && (
                <View
                  style={[
                    styles.stepLine,
                    {
                      backgroundColor: isCompleted ? colors.primary : colors.gray[300],
                    },
                  ]}
                />
              )}
            </View>
            <Text
              style={[
                styles.stepLabel,
                {
                  color: isCompleted ? colors.primary : colors.gray[500],
                  fontWeight: isCurrent ? '600' : '400',
                },
              ]}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    flex: 1,
    height: 2,
    marginHorizontal: 8,
  },
  stepLabel: {
    fontSize: 12,
    marginLeft: 36,
    marginTop: 4,
  },
});