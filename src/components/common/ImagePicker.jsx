import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Camera, Upload, X } from 'lucide-react-native';
import { useImagePicker as useImagePickerHook } from '../../hooks/useImagePicker';

export function ImagePicker({ image, onImageSelected }) {
  const { pickImage, takePhoto } = useImagePickerHook();

  const handlePickImage = async () => {
    const result = await pickImage();
    if (result && onImageSelected) {
      onImageSelected(result);
    }
  };

  const handleTakePhoto = async () => {
    const result = await takePhoto();
    if (result && onImageSelected) {
      onImageSelected(result);
    }
  };

  return (
    <View>
      <View className="flex-row mb-4">
        <TouchableOpacity
          onPress={handlePickImage}
          className="flex-1 bg-white border border-gray-300 rounded-lg p-4 mr-2 items-center"
        >
          <Upload size={24} color="#6B7280" />
          <Text className="text-gray-500 text-sm mt-1">Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleTakePhoto}
          className="flex-1 bg-white border border-gray-300 rounded-lg p-4 ml-2 items-center"
        >
          <Camera size={24} color="#6B7280" />
          <Text className="text-gray-500 text-sm mt-1">Camera</Text>
        </TouchableOpacity>
      </View>

      {image && (
        <View className="relative mb-4">
          <Image
            source={{ uri: image.uri }}
            className="w-full h-48 rounded-lg"
          />
          <TouchableOpacity
            onPress={() => onImageSelected?.(null)}
            className="absolute top-2 right-2 bg-black/50 rounded-full p-1"
          >
            <X size={16} color="white" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}