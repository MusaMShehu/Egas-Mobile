
// // app/(tabs)/profile/edit.jsx
// import { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import { useRouter } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
// import { useTheme } from '../../../contexts/ThemeContext';
// import { useToast } from '../../../contexts/ToastContext';
// import useAuthStore from '../../../stores/authStore';
// import { useUpdateProfile } from '../../../hooks/useAuth';
// import Card from '../../../components/common/Card';
// import Input from '../../../components/common/Input';
// import Button from '../../../components/common/Button';
// import Avatar from '../../../components/common/Avatar';
// import Header from '../../../components/common/Header';

// export default function EditProfile() {
//   const router = useRouter();
//   const { colors } = useTheme();
//   const { showToast } = useToast();
//   const { user } = useAuthStore();
//   const updateProfile = useUpdateProfile();
  
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     phone: '',
//     address: '',
//     city: '',
//     state: '',
//   });
//   const [image, setImage] = useState(null);
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (user) {
//       setForm({
//         firstName: user.firstName || '',
//         lastName: user.lastName || '',
//         phone: user.phone || '',
//         address: user.address || '',
//         city: user.city || '',
//         state: user.state || '',
//       });
//     }
//   }, [user]);

//   const pickImage = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       aspect: [1, 1],
//       quality: 0.8,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0]);
//     }
//   };

//   const handleSubmit = () => {
//     const formData = new FormData();
//     Object.keys(form).forEach(key => {
//       if (form[key]) formData.append(key, form[key]);
//     });
    
//     if (image) {
//       formData.append('image', {
//         uri: image.uri,
//         type: 'image/jpeg',
//         name: 'profile.jpg',
//       });
//     }

//     updateProfile.mutate(formData, {
//       onSuccess: () => {
//         showToast('Profile updated successfully', 'success');
//         router.back();
//       },
//       onError: (err) => {
//         showToast(err.response?.data?.message || 'Update failed', 'error');
//       },
//     });
//   };

//   return (
//     <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
//       <Header title="Edit Profile" showBack={true} />
//       <View style={styles.content}>
//         {/* Avatar Section */}
//         <Card style={styles.avatarCard}>
//           <View style={styles.avatarContainer}>
//             <Avatar
//               source={image?.uri || user?.profileImage?.secure_url}
//               name={`${user?.firstName} ${user?.lastName}`}
//               size={100}
//             />
//             <TouchableOpacity 
//               onPress={pickImage}
//               style={[styles.changePhotoButton, { backgroundColor: colors.primary }]}
//             >
//               <Ionicons name="camera" size={20} color="#fff" />
//             </TouchableOpacity>
//           </View>
//           <TouchableOpacity onPress={pickImage}>
//             <Text style={[styles.changePhotoText, { color: colors.primary }]}>
//               Change Photo
//             </Text>
//           </TouchableOpacity>
//         </Card>

//         {/* Form */}
//         <Card style={styles.formCard}>
//           <Input
//             label="First Name"
//             value={form.firstName}
//             onChangeText={t => setForm(p => ({ ...p, firstName: t }))}
//             placeholder="Enter your first name"
//             leftIcon="person-outline"
//           />
//           <Input
//             label="Last Name"
//             value={form.lastName}
//             onChangeText={t => setForm(p => ({ ...p, lastName: t }))}
//             placeholder="Enter your last name"
//             leftIcon="person-outline"
//           />
//           <Input
//             label="Phone Number"
//             value={form.phone}
//             onChangeText={t => setForm(p => ({ ...p, phone: t }))}
//             placeholder="Enter your phone number"
//             keyboardType="phone-pad"
//             leftIcon="call-outline"
//           />
//           <Input
//             label="Address"
//             value={form.address}
//             onChangeText={t => setForm(p => ({ ...p, address: t }))}
//             placeholder="Enter your street address"
//             leftIcon="location-outline"
//           />
//           <Input
//             label="City"
//             value={form.city}
//             onChangeText={t => setForm(p => ({ ...p, city: t }))}
//             placeholder="Enter your city"
//             leftIcon="business-outline"
//           />
//           <Input
//             label="State"
//             value={form.state}
//             onChangeText={t => setForm(p => ({ ...p, state: t }))}
//             placeholder="Enter your state"
//             leftIcon="map-outline"
//           />
//         </Card>

//         <Button
//           title="Save Changes"
//           onPress={handleSubmit}
//           loading={updateProfile.isPending}
//           fullWidth
//           style={styles.saveButton}
//         />
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     padding: 16,
//     paddingBottom: 40,
//   },
//   avatarCard: {
//     alignItems: 'center',
//     marginBottom: 16,
//     paddingVertical: 24,
//   },
//   avatarContainer: {
//     position: 'relative',
//     marginBottom: 12,
//   },
//   changePhotoButton: {
//     position: 'absolute',
//     bottom: 0,
//     right: 0,
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   changePhotoText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   formCard: {
//     marginBottom: 24,
//   },
//   saveButton: {
//     marginTop: 8,
//   },
// });






















// app/(tabs)/profile/edit.jsx
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  Modal,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import useAuthStore from '../../../stores/authStore';
import { useUpdateProfile } from '../../../hooks/useAuth';
import Card from '../../../components/common/Card';
import Input from '../../../components/common/Input';
import Button from '../../../components/common/Button';
import Avatar from '../../../components/common/Avatar';
import Header from '../../../components/common/Header';

export default function EditProfile() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { user, updateUser } = useAuthStore();
  const updateProfile = useUpdateProfile();
  
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    dob: '',
    gender: '',
    gpsCoordinates: null,
  });
  
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [locationAddress, setLocationAddress] = useState('');
  
  // Date picker states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  
  // Gender dropdown states
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  
  const genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
  ];

  useEffect(() => {
    if (user) {
      // Format date if exists
      let formattedDate = '';
      if (user.dob) {
        const date = new Date(user.dob);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        formattedDate = `${year}-${month}-${day}`;
        setSelectedDate(date);
      }
      
      setForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        dob: formattedDate,
        gender: user.gender || '',
        gpsCoordinates: user.gpsCoordinates || null,
      });
      
      // Set location address if GPS exists
      if (user.gpsCoordinates && user.gpsCoordinates.coordinates) {
        setLocationAddress(`${user.address || ''}, ${user.city || ''}, ${user.state || ''}`);
      }
    }
  }, [user]);

  const updateForm = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  // Handle date selection
  const onDateChange = (event, date) => {
    if (Platform.OS === 'ios') {
      setShowDatePicker(false);
    } else {
      setShowDatePicker(false);
    }
    
    if (date) {
      setSelectedDate(date);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      updateForm('dob', formattedDate);
    }
  };

  // Handle gender selection
  const selectGender = (genderValue) => {
    updateForm('gender', genderValue);
    setShowGenderDropdown(false);
  };

  // Fetch user's current location
  const fetchCurrentLocation = async () => {
    setIsFetchingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'Please enable location access to use this feature.',
          [{ text: 'OK' }]
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;
      
      const gpsData = {
        type: 'Point',
        coordinates: [longitude, latitude],
      };
      
      updateForm('gpsCoordinates', gpsData);
      
      // Reverse geocode to get address
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });
      
      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        const fullAddress = [
          address.street,
          address.district,
          address.city,
          address.region,
        ]
          .filter(Boolean)
          .join(', ');
        
        setLocationAddress(fullAddress);
        
        // Auto-fill address fields if they're empty or user confirms
        Alert.alert(
          'Update Address?',
          `Would you like to update your address with:\n\n${fullAddress}`,
          [
            { text: 'No', style: 'cancel' },
            { 
              text: 'Yes', 
              onPress: () => {
                if (address.street) updateForm('address', address.street);
                if (address.city || address.district) {
                  updateForm('city', address.city || address.district);
                }
                if (address.region) updateForm('state', address.region);
              }
            }
          ]
        );
      }
      
      showToast('Location captured successfully!', 'success');
    } catch (error) {
      console.error('Location error:', error);
      Alert.alert(
        'Error',
        'Failed to get your location. Please check your GPS settings.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsFetchingLocation(false);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Please allow access to your photo library.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\+?[0-9]{10,15}$/.test(form.phone)) newErrors.phone = 'Invalid phone number';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.state.trim()) newErrors.state = 'State is required';
    if (!form.dob) newErrors.dob = 'Date of birth is required';
    if (!form.gender) newErrors.gender = 'Gender is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    
    const formData = new FormData();
    
    // Add all form fields
    formData.append('firstName', form.firstName.trim());
    formData.append('lastName', form.lastName.trim());
    formData.append('phone', form.phone.trim());
    formData.append('address', form.address.trim());
    formData.append('city', form.city.trim());
    formData.append('state', form.state.trim());
    formData.append('dob', form.dob);
    formData.append('gender', form.gender);
    
    // Add GPS coordinates if available
    if (form.gpsCoordinates) {
      formData.append('gpsCoordinates', JSON.stringify(form.gpsCoordinates));
    }
    
    // Add profile image if changed
    if (image) {
      const filename = image.uri.split('/').pop();
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';
      
      formData.append('profileImage', {
        uri: image.uri,
        name: filename,
        type,
      });
    }

    updateProfile.mutate(formData, {
      onSuccess: (response) => {
        // Update local user data
        if (response.data.success) {
          updateUser(response.data.data);
          showToast('Profile updated successfully', 'success');
          router.back();
        }
      },
      onError: (err) => {
        showToast(err.response?.data?.message || 'Update failed', 'error');
      },
    });
  };

  // Gender Dropdown Component
  const GenderDropdown = () => (
    <Modal
      visible={showGenderDropdown}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowGenderDropdown(false)}
    >
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1} 
        onPress={() => setShowGenderDropdown(false)}
      >
        <View style={[styles.dropdownContainer, { backgroundColor: colors.surface }]}>
          <View style={[styles.dropdownHeader, { borderBottomColor: colors.border }]}>
            <Text style={[styles.dropdownTitle, { color: colors.text }]}>Select Gender</Text>
            <TouchableOpacity onPress={() => setShowGenderDropdown(false)}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
          {genderOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.dropdownItem,
                { borderBottomColor: colors.border },
                form.gender === option.value && { backgroundColor: colors.primary + '10' }
              ]}
              onPress={() => selectGender(option.value)}
            >
              <Text 
                style={[
                  styles.dropdownItemText, 
                  { color: form.gender === option.value ? colors.primary : colors.text }
                ]}
              >
                {option.label}
              </Text>
              {form.gender === option.value && (
                <Ionicons name="checkmark" size={20} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <GenderDropdown />
      <Header title="Edit Profile" showBack={true} />
      <View style={styles.content}>
        {/* Avatar Section */}
        <Card style={styles.avatarCard}>
          <View style={styles.avatarContainer}>
            <Avatar
              source={image?.uri || user?.profileImage?.secure_url}
              name={`${user?.firstName} ${user?.lastName}`}
              size={100}
            />
            <TouchableOpacity 
              onPress={pickImage}
              style={[styles.changePhotoButton, { backgroundColor: colors.primary }]}
            >
              <Ionicons name="camera" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={pickImage}>
            <Text style={[styles.changePhotoText, { color: colors.primary }]}>
              Change Photo
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Form */}
        <Card style={styles.formCard}>
          <Input
            label="First Name *"
            value={form.firstName}
            onChangeText={t => updateForm('firstName', t)}
            placeholder="Enter your first name"
            leftIcon="person-outline"
            error={errors.firstName}
          />
          
          <Input
            label="Last Name *"
            value={form.lastName}
            onChangeText={t => updateForm('lastName', t)}
            placeholder="Enter your last name"
            leftIcon="person-outline"
            error={errors.lastName}
          />
          
          <Input
            label="Phone Number *"
            value={form.phone}
            onChangeText={t => updateForm('phone', t)}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            leftIcon="call-outline"
            error={errors.phone}
          />
          
          {/* Date of Birth with Date Picker */}
          <TouchableOpacity onPress={() => setShowDatePicker(true)} activeOpacity={0.7}>
            <View pointerEvents="none">
              <Input
                label="Date of Birth *"
                value={form.dob}
                placeholder="Select your date of birth"
                leftIcon="calendar-outline"
                rightIcon="chevron-down-outline"
                editable={false}
                error={errors.dob}
              />
            </View>
          </TouchableOpacity>
          
          {showDatePicker && (
            <DateTimePicker
              value={selectedDate || new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onDateChange}
              maximumDate={new Date()}
              minimumDate={new Date(1900, 0, 1)}
            />
          )}
          
          {/* Gender Dropdown */}
          <TouchableOpacity onPress={() => setShowGenderDropdown(true)} activeOpacity={0.7}>
            <View pointerEvents="none">
              <Input
                label="Gender *"
                value={genderOptions.find(g => g.value === form.gender)?.label || ''}
                placeholder="Select your gender"
                leftIcon="people-outline"
                rightIcon="chevron-down-outline"
                editable={false}
                error={errors.gender}
              />
            </View>
          </TouchableOpacity>
          
          {/* GPS Location Section */}
          <View style={styles.locationSection}>
            <Button
              title="Update Current Location"
              onPress={fetchCurrentLocation}
              variant="outline"
              loading={isFetchingLocation}
              leftIcon="locate-outline"
              fullWidth
            />
            
            {form.gpsCoordinates && (
              <View style={[styles.locationPreview, { backgroundColor: colors.gray[50] }]}>
                <Ionicons name="location-outline" size={20} color={colors.primary} />
                <View style={styles.locationPreviewContent}>
                  <Text style={[styles.locationPreviewText, { color: colors.textSecondary }]}>
                    {locationAddress || 'Location captured'}
                  </Text>
                  <Text style={[styles.coordinatesText, { color: colors.textSecondary }]}>
                    Lat: {form.gpsCoordinates.coordinates[1]?.toFixed(6)}, 
                    Lng: {form.gpsCoordinates.coordinates[0]?.toFixed(6)}
                  </Text>
                </View>
              </View>
            )}
          </View>
          
          <Input
            label="Address *"
            value={form.address}
            onChangeText={t => updateForm('address', t)}
            placeholder="Enter your street address"
            leftIcon="location-outline"
            error={errors.address}
          />
          
          <Input
            label="City *"
            value={form.city}
            onChangeText={t => updateForm('city', t)}
            placeholder="Enter your city"
            leftIcon="business-outline"
            error={errors.city}
          />
          
          <Input
            label="State *"
            value={form.state}
            onChangeText={t => updateForm('state', t)}
            placeholder="Enter your state"
            leftIcon="map-outline"
            error={errors.state}
          />
        </Card>

        <Button
          title="Save Changes"
          onPress={handleSubmit}
          loading={updateProfile.isPending}
          fullWidth
          style={styles.saveButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  avatarCard: {
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  changePhotoButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '500',
  },
  formCard: {
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  saveButton: {
    marginTop: 8,
  },
  locationSection: {
    marginBottom: 16,
  },
  locationPreview: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    gap: 12,
  },
  locationPreviewContent: {
    flex: 1,
  },
  locationPreviewText: {
    fontSize: 14,
    marginBottom: 4,
  },
  coordinatesText: {
    fontSize: 11,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    width: '80%',
    maxWidth: 320,
    borderRadius: 12,
    overflow: 'hidden',
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  dropdownTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  dropdownItemText: {
    fontSize: 16,
  },
});