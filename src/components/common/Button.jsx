// import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';

// export function Button({
//   title,
//   onPress,
//   variant = 'primary',
//   size = 'md',
//   loading = false,
//   disabled = false,
//   className = '',
//   textClassName = '',
//   icon = null,
// }) {
//   const variants = {
//     primary: 'bg-primary',
//     secondary: 'bg-gray-500',
//     danger: 'bg-danger',
//     warning: 'bg-warning',
//     success: 'bg-success',
//     outline: 'bg-transparent border border-primary',
//     ghost: 'bg-transparent',
//   };

//   const sizes = {
//     sm: 'py-2 px-3',
//     md: 'py-3 px-6',
//     lg: 'py-4 px-8',
//   };

//   const textVariants = {
//     primary: 'text-white',
//     secondary: 'text-white',
//     danger: 'text-white',
//     warning: 'text-dark',
//     success: 'text-white',
//     outline: 'text-primary',
//     ghost: 'text-primary',
//   };

//   return (
//     <TouchableOpacity
//       onPress={onPress}
//       disabled={disabled || loading}
//       className={`${variants[variant]} ${sizes[size]} rounded-lg items-center justify-center flex-row ${className} ${disabled ? 'opacity-50' : ''}`}
//       activeOpacity={0.7}
//     >
//       {loading ? (
//         <ActivityIndicator
//           color={variant === 'outline' || variant === 'ghost' ? '#2E8B57' : 'white'}
//           className="mr-2"
//         />
//       ) : icon ? (
//         <View className="mr-2">{icon}</View>
//       ) : null}
//       <Text className={`${textVariants[variant]} font-semibold text-center ${textClassName}`}>
//         {title}
//       </Text>
//     </TouchableOpacity>
//   );
// }












// components/common/Button.jsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

export default function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}) {
  const { colors, typography, borderRadius } = useTheme();

  const getBackgroundColor = () => {
    if (disabled) return colors.gray[400];
    switch (variant) {
      case 'secondary':
        return colors.gray[200];
      case 'outline':
        return 'transparent';
      case 'danger':
        return colors.error;
      case 'warning':
        return colors.warning;
      case 'success':
        return colors.success;
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.gray[600];
    switch (variant) {
      case 'secondary':
        return colors.text;
      case 'outline':
        return colors.primary;
      case 'danger':
        return '#fff';
      case 'warning':
        return '#fff';
      case 'success':
        return '#fff';
      default:
        return '#fff';
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return { paddingVertical: 8, paddingHorizontal: 16 };
      case 'lg':
        return { paddingVertical: 14, paddingHorizontal: 24 };
      default:
        return { paddingVertical: 12, paddingHorizontal: 20 };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'sm': return 14;
      case 'lg': return 18;
      default: return 16;
    }
  };

  const buttonStyles = {
    backgroundColor: variant === 'outline' ? 'transparent' : getBackgroundColor(),
    borderWidth: variant === 'outline' ? 1 : 0,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    ...getPadding(),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        buttonStyles,
        fullWidth && styles.fullWidth,
        style,
      ]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons name={icon} size={20} color={getTextColor()} />
          )}
          <Text
            style={[
              {
                color: getTextColor(),
                fontSize: getFontSize(),
                fontWeight: typography.button.fontWeight,
              },
              styles.text,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <Ionicons name={icon} size={20} color={getTextColor()} />
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  text: {
    textAlign: 'center',
  },
});