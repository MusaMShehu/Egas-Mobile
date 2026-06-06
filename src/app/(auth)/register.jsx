// // app/(auth)/register.jsx
// import { useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
// } from 'react-native';
// import { Link, router } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useTheme } from '../../contexts/ThemeContext';
// import { useToast } from '../../contexts/ToastContext';
// import Button from '../../components/common/Button';
// import Input from '../../components/common/Input';
// import useAuthStore from '../../stores/authStore';

// export default function Register() {
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     password: '',
//     confirmPassword: '',
//     address: '',
//     city: '',
//     state: '',
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [step, setStep] = useState(1);

//   const { colors } = useTheme();
//   const insets = useSafeAreaInsets();
//   const { showToast } = useToast();
//   const { register } = useAuthStore();

//   const updateForm = (field, value) => {
//     setForm(prev => ({ ...prev, [field]: value }));
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
//   };

//   const validateStep1 = () => {
//     const newErrors = {};
//     if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
//     if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
//     if (!form.email.trim()) newErrors.email = 'Email is required';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email';
//     if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
//     else if (!/^\+?[0-9]{10,15}$/.test(form.phone)) newErrors.phone = 'Invalid phone number';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validateStep2 = () => {
//     const newErrors = {};
//     if (!form.password) newErrors.password = 'Password is required';
//     else if (form.password.length < 8) newErrors.password = 'Minimum 8 characters';
//     else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(form.password)) {
//       newErrors.password = 'Must contain uppercase, lowercase, number, and special character';
//     }
//     if (!form.confirmPassword) newErrors.confirmPassword = 'Please confirm password';
//     else if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validateStep3 = () => {
//     const newErrors = {};
//     if (!form.address.trim()) newErrors.address = 'Address is required';
//     if (!form.city.trim()) newErrors.city = 'City is required';
//     if (!form.state.trim()) newErrors.state = 'State is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleRegister = async () => {
//     if (!validateStep1() || !validateStep2() || !validateStep3()) return;

//     setLoading(true);
//     try {
//       const formData = new FormData();
//       formData.append('firstName', form.firstName);
//       formData.append('lastName', form.lastName);
//       formData.append('email', form.email.toLowerCase());
//       formData.append('phone', form.phone);
//       formData.append('password', form.password);
//       formData.append('confirmPassword', form.confirmPassword);
//       formData.append('address', form.address);
//       formData.append('city', form.city);
//       formData.append('state', form.state);
//       formData.append('gps', JSON.stringify({ type: 'Point', coordinates: [0, 0] }));

//       await register(formData);
//       showToast('Registration successful! Welcome to E-GAS.', 'success');
//       router.replace('/(tabs)');
//     } catch (error) {
//       showToast(error.response?.data?.message || 'Registration failed. Please try again.', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const StepIndicator = () => (
//     <View style={styles.stepIndicatorContainer}>
//       {[1, 2, 3].map(s => (
//         <View key={s} style={styles.stepItem}>
//           <View
//             style={[
//               styles.stepCircle,
//               {
//                 backgroundColor: s <= step ? colors.primary : colors.gray[300],
//               },
//             ]}
//           >
//             <Text style={styles.stepCircleText}>{s}</Text>
//           </View>
//           {s < 3 && (
//             <View
//               style={[
//                 styles.stepLine,
//                 {
//                   backgroundColor: s < step ? colors.primary : colors.gray[300],
//                 },
//               ]}
//             />
//           )}
//         </View>
//       ))}
//     </View>
//   );

//   const renderStep1 = () => (
//     <View>
//       <Input
//         label="First Name"
//         value={form.firstName}
//         onChangeText={(text) => updateForm('firstName', text)}
//         placeholder="Enter your first name"
//         leftIcon="person-outline"
//         error={errors.firstName}
//       />
//       <Input
//         label="Last Name"
//         value={form.lastName}
//         onChangeText={(text) => updateForm('lastName', text)}
//         placeholder="Enter your last name"
//         leftIcon="person-outline"
//         error={errors.lastName}
//       />
//       <Input
//         label="Email Address"
//         value={form.email}
//         onChangeText={(text) => updateForm('email', text)}
//         placeholder="Enter your email"
//         keyboardType="email-address"
//         autoCapitalize="none"
//         leftIcon="mail-outline"
//         error={errors.email}
//       />
//       <Input
//         label="Phone Number"
//         value={form.phone}
//         onChangeText={(text) => updateForm('phone', text)}
//         placeholder="Enter your phone number"
//         keyboardType="phone-pad"
//         leftIcon="call-outline"
//         error={errors.phone}
//       />
//       <Button title="Next" onPress={() => setStep(2)} fullWidth />
//     </View>
//   );

//   const renderStep2 = () => (
//     <View>
//       <Input
//         label="Password"
//         value={form.password}
//         onChangeText={(text) => updateForm('password', text)}
//         placeholder="Create a strong password"
//         secureTextEntry={!showPassword}
//         leftIcon="lock-closed-outline"
//         rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
//         onRightIconPress={() => setShowPassword(!showPassword)}
//         error={errors.password}
//       />
//       <Input
//         label="Confirm Password"
//         value={form.confirmPassword}
//         onChangeText={(text) => updateForm('confirmPassword', text)}
//         placeholder="Confirm your password"
//         secureTextEntry={!showConfirmPassword}
//         leftIcon="lock-closed-outline"
//         rightIcon={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
//         onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
//         error={errors.confirmPassword}
//       />
//       <View style={styles.stepButtons}>
//         <Button title="Back" variant="outline" onPress={() => setStep(1)} style={styles.stepButtonLeft} />
//         <Button title="Next" onPress={() => setStep(3)} style={styles.stepButtonRight} />
//       </View>
//     </View>
//   );

//   const renderStep3 = () => (
//     <View>
//       <Input
//         label="Address"
//         value={form.address}
//         onChangeText={(text) => updateForm('address', text)}
//         placeholder="Enter your street address"
//         leftIcon="location-outline"
//         error={errors.address}
//       />
//       <Input
//         label="City"
//         value={form.city}
//         onChangeText={(text) => updateForm('city', text)}
//         placeholder="Enter your city"
//         leftIcon="business-outline"
//         error={errors.city}
//       />
//       <Input
//         label="State"
//         value={form.state}
//         onChangeText={(text) => updateForm('state', text)}
//         placeholder="Enter your state"
//         leftIcon="map-outline"
//         error={errors.state}
//       />
//       <View style={styles.stepButtons}>
//         <Button title="Back" variant="outline" onPress={() => setStep(2)} style={styles.stepButtonLeft} />
//         <Button
//           title="Create Account"
//           onPress={handleRegister}
//           loading={loading}
//           style={styles.stepButtonRight}
//         />
//       </View>
//     </View>
//   );

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={[styles.container, { backgroundColor: colors.background }]}
//     >
//       <ScrollView
//         contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
//             <Text style={styles.logoText}>E</Text>
//           </View>
//           <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
//           <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
//             Join E-GAS and enjoy seamless gas delivery
//           </Text>
//         </View>

//         {/* Step Indicator */}
//         <StepIndicator />

//         {/* Form */}
//         <View style={[styles.formContainer, { backgroundColor: colors.surface }]}>
//           {step === 1 && renderStep1()}
//           {step === 2 && renderStep2()}
//           {step === 3 && renderStep3()}
//         </View>

//         {/* Login Link */}
//         <View style={styles.footer}>
//           <Text style={[styles.footerText, { color: colors.textSecondary }]}>
//             Already have an account?{' '}
//           </Text>
//           <Link href="/(auth)/login" asChild>
//             <TouchableOpacity>
//               <Text style={[styles.loginLink, { color: colors.primary }]}>
//                 Sign In
//               </Text>
//             </TouchableOpacity>
//           </Link>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//     paddingHorizontal: 24,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 24,
//   },
//   logoContainer: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 16,
//   },
//   logoText: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#fff',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   stepIndicatorContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 24,
//   },
//   stepItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   stepCircle: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   stepCircleText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 14,
//   },
//   stepLine: {
//     width: 40,
//     height: 2,
//     marginHorizontal: 4,
//   },
//   formContainer: {
//     borderRadius: 16,
//     padding: 24,
//     marginBottom: 24,
//   },
//   stepButtons: {
//     flexDirection: 'row',
//     marginTop: 8,
//   },
//   stepButtonLeft: {
//     flex: 1,
//     marginRight: 8,
//   },
//   stepButtonRight: {
//     flex: 1,
//     marginLeft: 8,
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//   },
//   footerText: {
//     fontSize: 14,
//   },
//   loginLink: {
//     fontSize: 14,
//     fontWeight: '600',
//   },
// });

// // app/(auth)/register.jsx
// import { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import { Link, router } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
// import * as Location from 'expo-location';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useTheme } from '../../contexts/ThemeContext';
// import { useToast } from '../../contexts/ToastContext';
// import Button from '../../components/common/Button';
// import Input from '../../components/common/Input';
// import useAuthStore from '../../stores/authStore';

// export default function Register() {
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     password: '',
//     address: '',
//     city: '',
//     state: '',
//     dob: '',
//     gender: '',
//     gpsCoordinates: null,
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [step, setStep] = useState(1);
//   const [profileImage, setProfileImage] = useState(null);
//   const [isFetchingLocation, setIsFetchingLocation] = useState(false);
//   const [locationAddress, setLocationAddress] = useState('');

//   const { colors } = useTheme();
//   const insets = useSafeAreaInsets();
//   const { showToast } = useToast();
//   const { register } = useAuthStore();

//   const updateForm = (field, value) => {
//     setForm(prev => ({ ...prev, [field]: value }));
//     if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
//   };

//   // Gender options
//   const genderOptions = ['Male', 'Female', 'Other'];

//   // Fetch user's current location
//   const fetchCurrentLocation = async () => {
//     setIsFetchingLocation(true);
//     try {
//       // Request permission
//       const { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== 'granted') {
//         Alert.alert(
//           'Permission Denied',
//           'Please enable location access to use this feature.',
//           [{ text: 'OK' }]
//         );
//         return;
//       }

//       // Get current position
//       const location = await Location.getCurrentPositionAsync({
//         accuracy: Location.Accuracy.High,
//       });

//       const { latitude, longitude } = location.coords;

//       // Create GPS coordinates object matching backend structure
//       const gpsData = {
//         type: 'Point',
//         coordinates: [longitude, latitude], // Backend expects [longitude, latitude]
//       };

//       updateForm('gpsCoordinates', gpsData);

//       // Reverse geocode to get address
//       const reverseGeocode = await Location.reverseGeocodeAsync({
//         latitude,
//         longitude,
//       });

//       if (reverseGeocode.length > 0) {
//         const address = reverseGeocode[0];
//         const fullAddress = [
//           address.street,
//           address.district,
//           address.city,
//           address.region,
//         ]
//           .filter(Boolean)
//           .join(', ');

//         setLocationAddress(fullAddress);

//         // Auto-fill address fields if they're empty
//         if (!form.address && address.street) {
//           updateForm('address', address.street);
//         }
//         if (!form.city && (address.city || address.district)) {
//           updateForm('city', address.city || address.district);
//         }
//         if (!form.state && address.region) {
//           updateForm('state', address.region);
//         }
//       }

//       showToast('Location captured successfully!', 'success');
//     } catch (error) {
//       console.error('Location error:', error);
//       Alert.alert(
//         'Error',
//         'Failed to get your location. Please check your GPS settings.',
//         [{ text: 'OK' }]
//       );
//     } finally {
//       setIsFetchingLocation(false);
//     }
//   };

//   // Pick profile image
//   const pickProfileImage = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//       if (status !== 'granted') {
//         Alert.alert('Permission Denied', 'Please allow access to your photo library.');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         aspect: [1, 1],
//         quality: 0.8,
//         base64: false,
//       });

//       if (!result.canceled && result.assets[0]) {
//         setProfileImage(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Image picker error:', error);
//       showToast('Failed to pick image', 'error');
//     }
//   };

//   const validateStep1 = () => {
//     const newErrors = {};
//     if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
//     if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
//     if (!form.email.trim()) newErrors.email = 'Email is required';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email format';
//     if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
//     else if (!/^\+?[0-9]{10,15}$/.test(form.phone)) newErrors.phone = 'Invalid phone number (10-15 digits)';
//     if (!form.dob) newErrors.dob = 'Date of birth is required';
//     if (!form.gender) newErrors.gender = 'Gender is required';
//     if (!form.password) newErrors.password = 'Password is required';
//     else if (form.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
//     else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(form.password)) {
//       newErrors.password = 'Must contain uppercase, lowercase, number, and special character';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validateStep2 = () => {
//     const newErrors = {};
//     if (!form.address.trim()) newErrors.address = 'Address is required';
//     if (!form.city.trim()) newErrors.city = 'City is required';
//     if (!form.state.trim()) newErrors.state = 'State is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleRegister = async () => {
//     if (!validateStep1() || !validateStep2()) return;

//     setLoading(true);
//     try {
//       // Create FormData for multipart/form-data upload
//       const formData = new FormData();

//       // Add all user fields matching backend expectations
//       formData.append('firstName', form.firstName.trim());
//       formData.append('lastName', form.lastName.trim());
//       formData.append('email', form.email.trim().toLowerCase());
//       formData.append('password', form.password);
//       formData.append('phone', form.phone.trim());
//       formData.append('address', form.address.trim());
//       formData.append('city', form.city.trim());
//       formData.append('state', form.state.trim());

//       if (form.dob) {
//         // Format date as ISO string for backend
//         const isoDate = new Date(form.dob).toISOString();
//         formData.append('dob', isoDate);
//       }

//       if (form.gender) {
//         formData.append('gender', form.gender.toLowerCase());
//       }

//       // Add GPS coordinates if available
//       if (form.gpsCoordinates) {
//         formData.append('gps', JSON.stringify(form.gpsCoordinates));
//       }

//       // Add profile image if selected
//       if (profileImage) {
//         const filename = profileImage.uri.split('/').pop();
//         const match = /\.(\w+)$/.exec(filename);
//         const type = match ? `image/${match[1]}` : 'image/jpeg';

//         formData.append('profileImage', {
//           uri: profileImage.uri,
//           name: filename,
//           type,
//         });
//       }

//       await register(formData);
//       showToast('Registration successful! Please verify your email.', 'success');
//       router.replace('/(tabs)');
//     } catch (error) {
//       console.error('Registration error:', error);
//       showToast(
//         error.response?.data?.message || 'Registration failed. Please try again.',
//         'error'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const StepIndicator = () => (
//     <View style={styles.stepIndicatorContainer}>
//       {[1, 2].map(s => (
//         <View key={s} style={styles.stepItem}>
//           <View
//             style={[
//               styles.stepCircle,
//               {
//                 backgroundColor: s <= step ? colors.primary : colors.border,
//               },
//             ]}
//           >
//             <Text style={[styles.stepCircleText, { color: s <= step ? '#fff' : colors.textSecondary }]}>
//               {s}
//             </Text>
//           </View>
//           {s < 2 && (
//             <View
//               style={[
//                 styles.stepLine,
//                 {
//                   backgroundColor: s < step ? colors.primary : colors.border,
//                 },
//               ]}
//             />
//           )}
//         </View>
//       ))}
//     </View>
//   );

//   const renderStep1 = () => (
//     <View>
//       {/* Profile Image Section */}
//       <TouchableOpacity style={styles.profileImageContainer} onPress={pickProfileImage}>
//         {profileImage ? (
//           <Image source={{ uri: profileImage.uri }} style={[styles.profileImage, { borderColor: colors.primary }]} />
//         ) : (
//           <View style={[styles.profileImagePlaceholder, { backgroundColor: colors.gray[100], borderColor: colors.border }]}>
//             <Ionicons name="camera-outline" size={40} color={colors.gray[400]} />
//             <Text style={[styles.profileImageText, { color: colors.textSecondary }]}>Add Photo</Text>
//           </View>
//         )}
//       </TouchableOpacity>

//       <Input
//         label="First Name *"
//         value={form.firstName}
//         onChangeText={(text) => updateForm('firstName', text)}
//         placeholder="Enter your first name"
//         leftIcon="person-outline"
//         error={errors.firstName}
//       />

//       <Input
//         label="Last Name *"
//         value={form.lastName}
//         onChangeText={(text) => updateForm('lastName', text)}
//         placeholder="Enter your last name"
//         leftIcon="person-outline"
//         error={errors.lastName}
//       />

//       <Input
//         label="Email Address *"
//         value={form.email}
//         onChangeText={(text) => updateForm('email', text)}
//         placeholder="Enter your email"
//         keyboardType="email-address"
//         autoCapitalize="none"
//         leftIcon="mail-outline"
//         error={errors.email}
//       />

//       <Input
//         label="Phone Number *"
//         value={form.phone}
//         onChangeText={(text) => updateForm('phone', text)}
//         placeholder="Enter your phone number"
//         keyboardType="phone-pad"
//         leftIcon="call-outline"
//         error={errors.phone}
//       />

//       <Input
//         label="Date of Birth *"
//         value={form.dob}
//         onChangeText={(text) => updateForm('dob', text)}
//         placeholder="YYYY-MM-DD"
//         leftIcon="calendar-outline"
//         error={errors.dob}
//       />

//       {/* Gender Selection */}
//       <View style={styles.genderContainer}>
//         <Text style={[styles.genderLabel, { color: colors.text }]}>Gender *</Text>
//         <View style={styles.genderOptions}>
//           {genderOptions.map((option) => (
//             <TouchableOpacity
//               key={option}
//               style={[
//                 styles.genderOption,
//                 {
//                   borderColor: form.gender === option ? colors.primary : colors.border,
//                   backgroundColor: form.gender === option ? colors.primary + '10' : 'transparent',
//                 },
//               ]}
//               onPress={() => updateForm('gender', option)}
//             >
//               <Text
//                 style={[
//                   styles.genderOptionText,
//                   { color: form.gender === option ? colors.primary : colors.textSecondary },
//                 ]}
//               >
//                 {option}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </View>
//         {errors.gender && <Text style={[styles.errorText, { color: colors.error }]}>{errors.gender}</Text>}
//       </View>

//       <Input
//         label="Password *"
//         value={form.password}
//         onChangeText={(text) => updateForm('password', text)}
//         placeholder="Create a strong password"
//         secureTextEntry={!showPassword}
//         leftIcon="lock-closed-outline"
//         rightIcon={showPassword ? 'eye-off-outline' : 'eye-outline'}
//         onRightIconPress={() => setShowPassword(!showPassword)}
//         error={errors.password}
//       />

//       <Button title="Next" onPress={() => setStep(2)} fullWidth />
//     </View>
//   );

//   const renderStep2 = () => (
//     <View>
//       {/* GPS Location Button */}
//       <View style={styles.locationSection}>
//         <Button
//           title="Get Current Location"
//           onPress={fetchCurrentLocation}
//           variant="outline"
//           loading={isFetchingLocation}
//           leftIcon="locate-outline"
//           fullWidth
//         />

//         {locationAddress && (
//           <View style={[styles.locationPreview, { backgroundColor: colors.gray[50] }]}>
//             <Ionicons name="location-outline" size={20} color={colors.primary} />
//             <Text style={[styles.locationPreviewText, { color: colors.textSecondary }]}>
//               {locationAddress}
//             </Text>
//           </View>
//         )}

//         {form.gpsCoordinates && (
//           <Text style={[styles.coordinatesText, { color: colors.textSecondary }]}>
//             Coordinates: {form.gpsCoordinates.coordinates[1]?.toFixed(6)}, {form.gpsCoordinates.coordinates[0]?.toFixed(6)}
//           </Text>
//         )}
//       </View>

//       <Input
//         label="Address *"
//         value={form.address}
//         onChangeText={(text) => updateForm('address', text)}
//         placeholder="Enter your street address"
//         leftIcon="location-outline"
//         error={errors.address}
//       />

//       <Input
//         label="City *"
//         value={form.city}
//         onChangeText={(text) => updateForm('city', text)}
//         placeholder="Enter your city"
//         leftIcon="business-outline"
//         error={errors.city}
//       />

//       <Input
//         label="State *"
//         value={form.state}
//         onChangeText={(text) => updateForm('state', text)}
//         placeholder="Enter your state"
//         leftIcon="map-outline"
//         error={errors.state}
//       />

//       <View style={styles.stepButtons}>
//         <Button
//           title="Back"
//           variant="outline"
//           onPress={() => setStep(1)}
//           style={styles.stepButtonLeft}
//         />
//         <Button
//           title="Create Account"
//           onPress={handleRegister}
//           loading={loading}
//           style={styles.stepButtonRight}
//         />
//       </View>
//     </View>
//   );

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={[styles.container, { backgroundColor: colors.background }]}
//     >
//       <ScrollView
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
//         ]}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.header}>
//           <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
//             <Text style={styles.logoText}>E</Text>
//           </View>
//           <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
//           <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
//             Join E-GAS and enjoy seamless gas delivery
//           </Text>
//         </View>

//         <StepIndicator />

//         <View style={[styles.formContainer, { backgroundColor: colors.surface }]}>
//           {step === 1 && renderStep1()}
//           {step === 2 && renderStep2()}
//         </View>

//         <View style={styles.footer}>
//           <Text style={[styles.footerText, { color: colors.textSecondary }]}>
//             Already have an account?{' '}
//           </Text>
//           <Link href="/(auth)/login" asChild>
//             <TouchableOpacity>
//               <Text style={[styles.loginLink, { color: colors.primary }]}>Sign In</Text>
//             </TouchableOpacity>
//           </Link>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//     paddingHorizontal: 24,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 24,
//   },
//   logoContainer: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 16,
//   },
//   logoText: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#fff',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   stepIndicatorContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 24,
//   },
//   stepItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   stepCircle: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   stepCircleText: {
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
//   stepLine: {
//     width: 60,
//     height: 2,
//     marginHorizontal: 8,
//   },
//   formContainer: {
//     borderRadius: 16,
//     padding: 20,
//     marginBottom: 24,
//   },
//   profileImageContainer: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   profileImage: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     borderWidth: 3,
//   },
//   profileImagePlaceholder: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     borderWidth: 2,
//     borderStyle: 'dashed',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   profileImageText: {
//     fontSize: 12,
//     marginTop: 8,
//   },
//   genderContainer: {
//     marginBottom: 16,
//   },
//   genderLabel: {
//     fontSize: 14,
//     fontWeight: '500',
//     marginBottom: 8,
//   },
//   genderOptions: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   genderOption: {
//     flex: 1,
//     paddingVertical: 10,
//     paddingHorizontal: 16,
//     borderRadius: 8,
//     borderWidth: 1,
//     alignItems: 'center',
//   },
//   genderOptionText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   errorText: {
//     fontSize: 12,
//     marginTop: 4,
//   },
//   locationSection: {
//     marginBottom: 20,
//   },
//   locationPreview: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 12,
//     borderRadius: 8,
//     marginTop: 12,
//     gap: 8,
//   },
//   locationPreviewText: {
//     flex: 1,
//     fontSize: 14,
//   },
//   coordinatesText: {
//     fontSize: 12,
//     marginTop: 8,
//     textAlign: 'center',
//   },
//   stepButtons: {
//     flexDirection: 'row',
//     marginTop: 16,
//     gap: 12,
//   },
//   stepButtonLeft: {
//     flex: 1,
//   },
//   stepButtonRight: {
//     flex: 1,
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     paddingBottom: 20,
//   },
//   footerText: {
//     fontSize: 14,
//   },
//   loginLink: {
//     fontSize: 14,
//     fontWeight: '600',
//   },
// });

// app/(auth)/register.jsx
import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
  Modal,
  Image,
} from "react-native";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../contexts/ThemeContext";
import { useToast } from "../../contexts/ToastContext";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import useAuthStore from "../../stores/authStore";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    dob: "",
    gender: "",
    gpsCoordinates: null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1);
  const [profileImage, setProfileImage] = useState(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [locationAddress, setLocationAddress] = useState("");

  // Date picker states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  // Gender dropdown states
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);

  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();
  const { register } = useAuthStore();

  // Gender options
  const genderOptions = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" },
  ];

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
    // Clear confirm password error if password changes
    if (field === "password" && errors.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: null }));
    }
  };

  // Handle date selection
  const onDateChange = (event, date) => {
    if (Platform.OS === "ios") {
      setShowDatePicker(false);
    } else {
      setShowDatePicker(false);
    }

    if (date) {
      setSelectedDate(date);
      // Format date as YYYY-MM-DD for backend
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const formattedDate = `${year}-${month}-${day}`;
      updateForm("dob", formattedDate);
    }
  };

  // Handle gender selection
  const selectGender = (genderValue) => {
    updateForm("gender", genderValue);
    setShowGenderDropdown(false);
  };

  // Fetch user's current location
  const fetchCurrentLocation = async () => {
    setIsFetchingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Please enable location access to use this feature.",
          [{ text: "OK" }],
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;

      const gpsData = {
        type: "Point",
        coordinates: [longitude, latitude],
      };

      updateForm("gpsCoordinates", gpsData);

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
          .join(", ");

        setLocationAddress(fullAddress);

        if (!form.address && address.street) {
          updateForm("address", address.street);
        }
        if (!form.city && (address.city || address.district)) {
          updateForm("city", address.city || address.district);
        }
        if (!form.state && address.region) {
          updateForm("state", address.region);
        }
      }

      showToast("Location captured successfully!", "success");
    } catch (error) {
      console.error("Location error:", error);
      Alert.alert(
        "Error",
        "Failed to get your location. Please check your GPS settings.",
        [{ text: "OK" }],
      );
    } finally {
      setIsFetchingLocation(false);
    }
  };

  // Pick profile image
  const pickProfileImage = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Please allow access to your photo library.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: false,
      });

      if (!result.canceled && result.assets[0]) {
        setProfileImage(result.assets[0]);
      }
    } catch (error) {
      console.error("Image picker error:", error);
      showToast("Failed to pick image", "error");
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email format";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\+?[0-9]{10,15}$/.test(form.phone))
      newErrors.phone = "Invalid phone number (10-15 digits)";
    if (!form.dob) newErrors.dob = "Date of birth is required";
    if (!form.gender) newErrors.gender = "Gender is required";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";
    else if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(form.password)
    ) {
      newErrors.password =
        "Must contain uppercase, lowercase, number, and special character";
    }
    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateStep1() || !validateStep2()) return;

    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("firstName", form.firstName.trim());
      formData.append("lastName", form.lastName.trim());
      formData.append("email", form.email.trim().toLowerCase());
      formData.append("password", form.password);
      formData.append("phone", form.phone.trim());
      formData.append("address", form.address.trim());
      formData.append("city", form.city.trim());
      formData.append("state", form.state.trim());

      if (form.dob) {
        formData.append("dob", form.dob);
      }

      if (form.gender) {
        formData.append("gender", form.gender);
      }

      if (form.gpsCoordinates) {
        formData.append("gps", JSON.stringify(form.gpsCoordinates));
      }

      if (profileImage) {
        const filename = profileImage.uri.split("/").pop();
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : "image/jpeg";

        formData.append("profileImage", {
          uri: profileImage.uri,
          name: filename,
          type,
        });
      }

      await register(formData);
      showToast(
        "Registration successful! Please verify your email.",
        "success",
      );
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Registration error:", error);
      showToast(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const StepIndicator = () => (
    <View style={styles.stepIndicatorContainer}>
      {[1, 2].map((s) => (
        <View key={s} style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              {
                backgroundColor: s <= step ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.stepCircleText,
                { color: s <= step ? "#fff" : colors.textSecondary },
              ]}
            >
              {s}
            </Text>
          </View>
          {s < 2 && (
            <View
              style={[
                styles.stepLine,
                {
                  backgroundColor: s < step ? colors.primary : colors.border,
                },
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );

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
        <View
          style={[
            styles.dropdownContainer,
            { backgroundColor: colors.surface },
          ]}
        >
          <View
            style={[
              styles.dropdownHeader,
              { borderBottomColor: colors.border },
            ]}
          >
            <Text style={[styles.dropdownTitle, { color: colors.text }]}>
              Select Gender
            </Text>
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
                form.gender === option.value && {
                  backgroundColor: colors.primary + "10",
                },
              ]}
              onPress={() => selectGender(option.value)}
            >
              <Text
                style={[
                  styles.dropdownItemText,
                  {
                    color:
                      form.gender === option.value
                        ? colors.primary
                        : colors.text,
                  },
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

  const renderStep1 = () => (
    <View>
      <TouchableOpacity
        style={styles.profileImageContainer}
        onPress={pickProfileImage}
      >
        {profileImage ? (
          <Image
            source={{ uri: profileImage.uri }}
            style={[styles.profileImage, { borderColor: colors.primary }]}
          />
        ) : (
          <View
            style={[
              styles.profileImagePlaceholder,
              { backgroundColor: colors.gray[100], borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="camera-outline"
              size={40}
              color={colors.gray[400]}
            />
            <Text
              style={[styles.profileImageText, { color: colors.textSecondary }]}
            >
              Add Photo
            </Text>
          </View>
        )}
      </TouchableOpacity>
      <View style={ styles.profileImageTagContainer }>
        <Text style={[styles.profileImageTagText, { color: colors.textSecondary }]}>
          Profile image should be front view of your delivery location
        </Text>
      </View>

      <Input
        label="First Name *"
        value={form.firstName}
        onChangeText={(text) => updateForm("firstName", text)}
        placeholder="Enter your first name"
        leftIcon="person-outline"
        error={errors.firstName}
      />

      <Input
        label="Last Name *"
        value={form.lastName}
        onChangeText={(text) => updateForm("lastName", text)}
        placeholder="Enter your last name"
        leftIcon="person-outline"
        error={errors.lastName}
      />

      <Input
        label="Email Address *"
        value={form.email}
        onChangeText={(text) => updateForm("email", text)}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        leftIcon="mail-outline"
        error={errors.email}
      />

      <Input
        label="Phone Number *"
        value={form.phone}
        onChangeText={(text) => updateForm("phone", text)}
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
        leftIcon="call-outline"
        error={errors.phone}
      />

      {/* Date of Birth with Date Picker */}
      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        activeOpacity={0.7}
      >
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
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onDateChange}
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
        />
      )}

      {/* Gender Dropdown */}
      <TouchableOpacity
        onPress={() => setShowGenderDropdown(true)}
        activeOpacity={0.7}
      >
        <View pointerEvents="none">
          <Input
            label="Gender *"
            value={
              genderOptions.find((g) => g.value === form.gender)?.label || ""
            }
            placeholder="Select your gender"
            leftIcon="people-outline"
            rightIcon="chevron-down-outline"
            editable={false}
            error={errors.gender}
          />
        </View>
      </TouchableOpacity>

      <Input
        label="Password *"
        value={form.password}
        onChangeText={(text) => updateForm("password", text)}
        placeholder="Create a strong password"
        secureTextEntry={!showPassword}
        leftIcon="lock-closed-outline"
        rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
        onRightIconPress={() => setShowPassword(!showPassword)}
        error={errors.password}
      />

      <Input
        label="Confirm Password *"
        value={form.confirmPassword}
        onChangeText={(text) => updateForm("confirmPassword", text)}
        placeholder="Confirm your password"
        secureTextEntry={!showConfirmPassword}
        leftIcon="lock-closed-outline"
        rightIcon={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
        onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
        error={errors.confirmPassword}
      />

      <Button title="Next" onPress={() => setStep(2)} fullWidth />
    </View>
  );

  const renderStep2 = () => (
    <View>
      <View style={styles.locationSection}>
        <Button
          title="Get Current Location"
          onPress={fetchCurrentLocation}
          variant="outline"
          loading={isFetchingLocation}
          leftIcon="locate-outline"
          fullWidth
        />

        {locationAddress && (
          <View
            style={[
              styles.locationPreview,
              { backgroundColor: colors.gray[50] },
            ]}
          >
            <Ionicons
              name="location-outline"
              size={20}
              color={colors.primary}
            />
            <Text
              style={[
                styles.locationPreviewText,
                { color: colors.textSecondary },
              ]}
            >
              {locationAddress}
            </Text>
          </View>
        )}

        {form.gpsCoordinates && (
          <Text
            style={[styles.coordinatesText, { color: colors.textSecondary }]}
          >
            Coordinates: {form.gpsCoordinates.coordinates[1]?.toFixed(6)},{" "}
            {form.gpsCoordinates.coordinates[0]?.toFixed(6)}
          </Text>
        )}
      </View>

      <Input
        label="Address *"
        value={form.address}
        onChangeText={(text) => updateForm("address", text)}
        placeholder="Enter your street address"
        leftIcon="location-outline"
        error={errors.address}
      />

      <Input
        label="City *"
        value={form.city}
        onChangeText={(text) => updateForm("city", text)}
        placeholder="Enter your city"
        leftIcon="business-outline"
        error={errors.city}
      />

      <Input
        label="State *"
        value={form.state}
        onChangeText={(text) => updateForm("state", text)}
        placeholder="Enter your state"
        leftIcon="map-outline"
        error={errors.state}
      />

      <View style={styles.stepButtons}>
        <Button
          title="Back"
          variant="outline"
          onPress={() => setStep(1)}
          style={styles.stepButtonLeft}
        />
        <Button
          title="Create Account"
          onPress={handleRegister}
          loading={loading}
          style={styles.stepButtonRight}
        />
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <GenderDropdown />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View
            style={[styles.logoContainer, { backgroundColor: colors.primary }]}
          >
            <Image
              source={require("../../../assets/logo.png")}
              style={[styles.logoImage, { borderColor: colors.primary }]}
              resizeMode="contain"
            />
            {/* <Text style={styles.logoText}>E</Text> */}
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            Create Account
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Join E-GAS and enjoy seamless gas delivery
          </Text>
        </View>

        <StepIndicator />

        <View
          style={[styles.formContainer, { backgroundColor: colors.surface }]}
        >
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Already have an account?{" "}
          </Text>
          <Link href="/(auth)/login" asChild>
            <TouchableOpacity>
              <Text style={[styles.loginLink, { color: colors.primary }]}>
                Sign In
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  logoImage: {
    width: 80,
    height: 80,
    borderWidth: 0.8,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImageSmall: {
    width: 50,
    height: 50,
  },
  logoText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  stepIndicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  stepCircleText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  stepLine: {
    width: 60,
    height: 2,
    marginHorizontal: 8,
  },
  formContainer: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  profileImageContainer: {
    alignItems: "center",
    marginBottom: 5,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
  },
  profileImagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  profileImageText: {
    fontSize: 12,
    marginTop: 8,
  },
  profileImageTagContainer: {
     marginBottom: 20,
     alignItems: "center",
  },
  profileImageTagText: {
    fontSize: 12,
    maxWidth: 160,
  },
  locationSection: {
    marginBottom: 20,
  },
  locationPreview: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  locationPreviewText: {
    flex: 1,
    fontSize: 14,
  },
  coordinatesText: {
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
  },
  stepButtons: {
    flexDirection: "row",
    marginTop: 16,
    gap: 12,
  },
  stepButtonLeft: {
    flex: 1,
  },
  stepButtonRight: {
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 14,
  },
  loginLink: {
    fontSize: 14,
    fontWeight: "600",
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  dropdownContainer: {
    width: "80%",
    maxWidth: 320,
    borderRadius: 12,
    overflow: "hidden",
  },
  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  dropdownTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  dropdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  dropdownItemText: {
    fontSize: 16,
  },
});
