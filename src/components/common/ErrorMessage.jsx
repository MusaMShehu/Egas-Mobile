import { View, Text, TouchableOpacity } from 'react-native';
import { AlertTriangle, RefreshCw } from 'lucide-react-native';

export function ErrorMessage({ message, onRetry }) {
  return (
    <View className="flex-1 items-center justify-center p-8">
      <AlertTriangle size={48} color="#DC143C" />
      <Text className="text-lg font-semibold text-gray-700 mt-4">Something went wrong</Text>
      <Text className="text-gray-500 text-center mt-2">{message}</Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          className="flex-row items-center mt-4 bg-primary px-4 py-2 rounded-lg"
        >
          <RefreshCw size={16} color="white" className="mr-2" />
          <Text className="text-white ml-2">Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
