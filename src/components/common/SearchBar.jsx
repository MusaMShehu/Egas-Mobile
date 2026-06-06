import { View, TextInput, TouchableOpacity } from 'react-native';
import { Search, X } from 'lucide-react-native';

export function SearchBar({ value, onChangeText, placeholder = 'Search...', onClear }) {
  return (
    <View className="flex-row items-center bg-white border border-gray-300 rounded-lg px-3 mb-4">
      <Search size={20} color="#9CA3AF" />
      <TextInput
        className="flex-1 p-3 text-gray-800"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
      />
      {value?.length > 0 && (
        <TouchableOpacity onPress={onClear || (() => onChangeText(''))}>
          <X size={20} color="#9CA3AF" />
        </TouchableOpacity>
      )}
    </View>
  );
}