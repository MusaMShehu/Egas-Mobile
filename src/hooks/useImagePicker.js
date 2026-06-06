import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

export function useImagePicker() {
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const requestPermissions = async () => {
    if (Platform.OS !== 'web') {
      const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
      const { status: libraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (cameraStatus !== 'granted' || libraryStatus !== 'granted') {
        Alert.alert(
          'Permissions Required',
          'Sorry, we need camera and photo library permissions to make this work!'
        );
        return false;
      }
    }
    return true;
  };

  const pickImage = async (options = {}) => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return null;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      ...options,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      return result.assets[0];
    }
    return null;
  };

  const takePhoto = async (options = {}) => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return null;

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
      ...options,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
      return result.assets[0];
    }
    return null;
  };

  const clearImage = () => {
    setImage(null);
  };

  return {
    image,
    pickImage,
    takePhoto,
    clearImage,
    uploading,
    setUploading,
  };
}