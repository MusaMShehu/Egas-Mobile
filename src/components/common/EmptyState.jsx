// import { View, Text } from 'react-native';
// import { Inbox } from 'lucide-react-native';

// export function EmptyState({
//   icon = <Inbox size={48} color="#9CA3AF" />,
//   title = 'No items found',
//   message = '',
//   children,
// }) {
//   return (
//     <View className="flex-1 items-center justify-center p-8">
//       {icon}
//       <Text className="text-lg font-semibold text-gray-700 mt-4">{title}</Text>
//       {message && <Text className="text-gray-500 text-center mt-2">{message}</Text>}
//       {children}
//     </View>
//   );
// }













// components/common/EmptyState.jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../contexts/ThemeContext';
import Button from './Button';

export default function EmptyState({ 
  icon = 'folder-outline',
  title = 'Nothing here',
  message = 'No items to display',
  actionTitle,
  onAction,
}) {
  const { colors, typography } = useTheme();

  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={64} color={colors.gray[400]} />
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
      {actionTitle && onAction && (
        <Button
          title={actionTitle}
          onPress={onAction}
          variant="outline"
          style={styles.button}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    minWidth: 150,
  },
});