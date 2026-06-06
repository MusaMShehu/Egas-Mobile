import { View, ActivityIndicator, Text } from 'react-native';

export function Loading({ message = 'Loading...', fullScreen = false }) {
  const content = (
    <View className="items-center justify-center p-4">
      <ActivityIndicator size="large" color="#2E8B57" />
      {message && <Text className="text-gray-500 mt-2">{message}</Text>}
    </View>
  );

  if (fullScreen) {
    return <View className="flex-1 bg-white items-center justify-center">{content}</View>;
  }

  return content;
}