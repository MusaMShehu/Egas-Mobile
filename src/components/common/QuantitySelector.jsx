// components/common/QuantitySelector.jsx
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

export default function QuantitySelector({ 
  quantity, 
  onIncrease, 
  onDecrease, 
  max = 99,
  min = 1,
  size = 'md',
  disabled = false,
}) {
  const { colors } = useTheme();

  const getButtonSize = () => {
    switch (size) {
      case 'sm': return 28;
      case 'lg': return 40;
      default: return 32;
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'sm': return 14;
      case 'lg': return 20;
      default: return 16;
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'sm': return 14;
      case 'lg': return 18;
      default: return 16;
    }
  };

  const buttonSize = getButtonSize();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onDecrease}
        disabled={disabled || quantity <= min}
        style={[
          styles.button,
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
            backgroundColor: colors.gray[100],
            opacity: disabled || quantity <= min ? 0.5 : 1,
          },
        ]}
      >
        <Ionicons name="remove" size={getIconSize()} color={colors.text} />
      </TouchableOpacity>
      
      <Text style={[styles.quantity, { color: colors.text, fontSize: getFontSize() }]}>
        {quantity}
      </Text>
      
      <TouchableOpacity
        onPress={onIncrease}
        disabled={disabled || quantity >= max}
        style={[
          styles.button,
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
            backgroundColor: colors.gray[100],
            opacity: disabled || quantity >= max ? 0.5 : 1,
          },
        ]}
      >
        <Ionicons name="add" size={getIconSize()} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    marginHorizontal: 12,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
});