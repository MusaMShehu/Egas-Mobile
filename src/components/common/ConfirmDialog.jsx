import { View, Text, Alert } from 'react-native';

export function confirmDialog({
  title = 'Confirm',
  message = 'Are you sure?',
  confirmText = 'Yes',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  destructive = false,
}) {
  Alert.alert(
    title,
    message,
    [
      {
        text: cancelText,
        onPress: onCancel,
        style: 'cancel',
      },
      {
        text: confirmText,
        onPress: onConfirm,
        style: destructive ? 'destructive' : 'default',
      },
    ],
    { cancelable: true }
  );
}