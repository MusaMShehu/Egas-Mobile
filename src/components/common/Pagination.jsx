import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  showTotal = false,
  total = 0,
}) {
  if (totalPages <= 1) return null;

  return (
    <View className="flex-row items-center justify-between py-4 px-2">
      <TouchableOpacity
        onPress={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={`flex-row items-center px-3 py-2 rounded-lg ${
          currentPage <= 1 ? 'opacity-30' : 'bg-gray-100'
        }`}
      >
        <ChevronLeft size={18} color="#4B5563" />
        <Text className="text-gray-600 ml-1">Previous</Text>
      </TouchableOpacity>

      <View className="flex-row items-center">
        <Text className="text-gray-600">
          Page {currentPage} of {totalPages}
        </Text>
        {showTotal && (
          <Text className="text-gray-400 text-xs ml-2">({total} items)</Text>
        )}
      </View>

      <TouchableOpacity
        onPress={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={`flex-row items-center px-3 py-2 rounded-lg ${
          currentPage >= totalPages ? 'opacity-30' : 'bg-gray-100'
        }`}
      >
        <Text className="text-gray-600 mr-1">Next</Text>
        <ChevronRight size={18} color="#4B5563" />
      </TouchableOpacity>
    </View>
  );
}