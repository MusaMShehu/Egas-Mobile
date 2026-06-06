// import { View, Text, TextInput } from 'react-native';
// import { useState } from 'react';

// export function Input({
//   label,
//   error,
//   leftIcon,
//   rightIcon,
//   className = '',
//   containerClassName = '',
//   ...props
// }) {
//   const [isFocused, setIsFocused] = useState(false);

//   return (
//     <View className={`mb-4 ${containerClassName}`}>
//       {label && (
//         <Text className="text-gray-700 mb-1 font-medium text-sm">{label}</Text>
//       )}
//       <View
//         className={`flex-row items-center border rounded-lg bg-white ${
//           isFocused ? 'border-primary' : error ? 'border-danger' : 'border-gray-300'
//         } ${className}`}
//       >
//         {leftIcon && <View className="pl-3">{leftIcon}</View>}
//         <TextInput
//           className="flex-1 p-3 text-gray-800"
//           placeholderTextColor="#9CA3AF"
//           onFocus={() => setIsFocused(true)}
//           onBlur={() => setIsFocused(false)}
//           {...props}
//         />
//         {rightIcon && <View className="pr-3">{rightIcon}</View>}
//       </View>
//       {error && <Text className="text-danger text-xs mt-1">{error}</Text>}
//     </View>
//   );
// }















// components/common/Input.jsx
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  autoCorrect = false,
  multiline = false,
  numberOfLines = 1,
  leftIcon,
  rightIcon,
  onRightIconPress,
  error,
  style,
  ...props
}) {
  const { colors, typography } = useTheme();

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          {label}
        </Text>
      )}
      <View style={[
        styles.inputContainer,
        {
          borderColor: error ? colors.error : colors.border,
          backgroundColor: colors.surface,
        },
        multiline && styles.multilineContainer,
      ]}>
        {leftIcon && (
          <Ionicons name={leftIcon} size={20} color={colors.gray[400]} style={styles.leftIcon} />
        )}
        <TextInput
          style={[
            styles.input,
            {
              color: colors.text,
              minHeight: multiline ? 80 : undefined,
            },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.gray[400]}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          textAlignVertical={multiline ? 'top' : 'center'}
          {...props}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress} style={styles.rightIcon}>
            <Ionicons name={rightIcon} size={20} color={colors.gray[400]} />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <Text style={[styles.errorText, { color: colors.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  multilineContainer: {
    alignItems: 'flex-start',
  },
  leftIcon: {
    marginLeft: 12,
  },
  rightIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
});