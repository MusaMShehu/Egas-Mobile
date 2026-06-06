import { View, Text, TouchableOpacity, Modal as RNModal, Pressable } from 'react-native';
import { X } from 'lucide-react-native';

export function Modal({ visible, onClose, title, children, showClose = true }) {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable className="flex-1 bg-black/50 justify-end" onPress={onClose}>
        <Pressable
          className="bg-white rounded-t-2xl max-h-[80%]"
          onPress={(e) => e.stopPropagation()}
        >
          <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
            <Text className="text-lg font-bold">{title}</Text>
            {showClose && (
              <TouchableOpacity onPress={onClose} className="p-1">
                <X size={24} color="#6B7280" />
              </TouchableOpacity>
            )}
          </View>
          <View className="p-4">{children}</View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}