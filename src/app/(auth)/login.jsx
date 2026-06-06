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

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});

//   const { colors } = useTheme();
//   const insets = useSafeAreaInsets();
//   const { showToast } = useToast();
//   const { login } = useAuthStore();

//   const validateForm = () => {
//     const newErrors = {};
//     if (!email.trim()) newErrors.email = 'Email is required';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email format';
//     if (!password) newErrors.password = 'Password is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleLogin = async () => {
//     if (!validateForm()) return;

//     setLoading(true);
//     try {
//       await login(email.trim().toLowerCase(), password);
//       showToast('Login successful!', 'success');
//       router.replace('/(tabs)');
//     } catch (error) {
//       showToast(error.message || 'Login failed. Please check your credentials.', 'error');
//     } finally {
//       setLoading(false);
//     }
//   };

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
//         {/* Logo / Header */}
//         <View style={styles.header}>
//           <View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
//             <Text style={styles.logoText}>E</Text>
//           </View>
//           <Text style={[styles.welcomeText, { color: colors.text }]}>Welcome Back</Text>
//           <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
//             Sign in to your E-GAS account to continue
//           </Text>
//         </View>

//         {/* Form */}
//         <View style={[styles.formContainer, { backgroundColor: colors.surface }]}>
//           <Input
//             label="Email Address"
//             value={email}
//             onChangeText={(text) => {
//               setEmail(text);
//               if (errors.email) setErrors(prev => ({ ...prev, email: null }));
//             }}
//             placeholder="Enter your email"
//             keyboardType="email-address"
//             autoCapitalize="none"
//             autoCorrect={false}
//             leftIcon="mail-outline"
//             error={errors.email}
//           />

//           <Input
//             label="Password"
//             value={password}
//             onChangeText={(text) => {
//               setPassword(text);
//               if (errors.password) setErrors(prev => ({ ...prev, password: null }));
//             }}
//             placeholder="Enter your password"
//             secureTextEntry={!showPassword}
//             leftIcon="lock-closed-outline"
//             rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
//             onRightIconPress={() => setShowPassword(!showPassword)}
//             error={errors.password}
//           />

//           <TouchableOpacity style={styles.forgotPassword}>
//             <Link href="/(auth)/forgot-password" asChild>
//               <Text style={[styles.forgotPasswordText, { color: colors.primary }]}>
//                 Forgot Password?
//               </Text>
//             </Link>
//           </TouchableOpacity>

//           <Button
//             title="Sign In"
//             onPress={handleLogin}
//             loading={loading}
//             fullWidth
//           />

//           {/* Divider */}
//           <View style={styles.dividerContainer}>
//             <View style={[styles.divider, { backgroundColor: colors.border }]} />
//             <Text style={[styles.dividerText, { color: colors.textSecondary }]}>or</Text>
//             <View style={[styles.divider, { backgroundColor: colors.border }]} />
//           </View>

//           {/* Social Login */}
//           <TouchableOpacity
//             style={[styles.socialButton, { borderColor: colors.border }]}
//             onPress={() => showToast('Google sign in coming soon', 'info')}
//           >
//             <Ionicons name="logo-google" size={20} color={colors.gray[600]} />
//             <Text style={[styles.socialButtonText, { color: colors.text }]}>
//               Continue with Google
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Register Link */}
//         <View style={styles.footer}>
//           <Text style={[styles.footerText, { color: colors.textSecondary }]}>
//             Don't have an account?{' '}
//           </Text>
//           <Link href="/(auth)/register" asChild>
//             <TouchableOpacity>
//               <Text style={[styles.registerLink, { color: colors.primary }]}>
//                 Create Account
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
//     marginBottom: 32,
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
//   welcomeText: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   formContainer: {
//     borderRadius: 16,
//     padding: 24,
//     marginBottom: 24,
//   },
//   forgotPassword: {
//     alignSelf: 'flex-end',
//     marginBottom: 20,
//   },
//   forgotPasswordText: {
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   dividerContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginVertical: 20,
//   },
//   divider: {
//     flex: 1,
//     height: 1,
//   },
//   dividerText: {
//     marginHorizontal: 16,
//     fontSize: 14,
//   },
//   socialButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 12,
//     borderWidth: 1,
//     borderRadius: 8,
//     gap: 10,
//   },
//   socialButtonText: {
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   footer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//   },
//   footerText: {
//     fontSize: 14,
//   },
//   registerLink: {
//     fontSize: 14,
//     fontWeight: '600',
//   },
// });

// app/(auth)/login.jsx
import { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../../contexts/ThemeContext";
import { useToast } from "../../contexts/ToastContext";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import useAuthStore from "../../stores/authStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();
  const { login } = useAuthStore();

  const validateForm = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await login(email.trim().toLowerCase(), password);
      showToast("Login successful!", "success");
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Login error:", error);
      showToast(
        error.message || "Login failed. Please check your credentials.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 },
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
          <Text style={[styles.welcomeText, { color: colors.text }]}>
            Welcome Back
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Sign in to your E-GAS account to continue
          </Text>
        </View>

        <View
          style={[styles.formContainer, { backgroundColor: colors.surface }]}
        >
          <Input
            label="Email Address"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
            }}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            leftIcon="mail-outline"
            error={errors.email}
          />

          <Input
            label="Password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password)
                setErrors((prev) => ({ ...prev, password: null }));
            }}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            leftIcon="lock-closed-outline"
            rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
            onRightIconPress={() => setShowPassword(!showPassword)}
            error={errors.password}
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Link href="/(auth)/forgot-password" asChild>
              <Text
                style={[styles.forgotPasswordText, { color: colors.primary }]}
              >
                Forgot Password?
              </Text>
            </Link>
          </TouchableOpacity>

          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
            fullWidth
          />

          <View style={styles.dividerContainer}>
            <View
              style={[styles.divider, { backgroundColor: colors.border }]}
            />
            <Text style={[styles.dividerText, { color: colors.textSecondary }]}>
              or
            </Text>
            <View
              style={[styles.divider, { backgroundColor: colors.border }]}
            />
          </View>

          <TouchableOpacity
            style={[styles.socialButton, { borderColor: colors.border }]}
            onPress={() => showToast("Google sign in coming soon", "info")}
          >
            <Ionicons
              name="logo-google"
              size={20}
              color={colors.gray?.[600] || "#666"}
            />
            <Text style={[styles.socialButtonText, { color: colors.text }]}>
              Continue with Google
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Don't have an account?{" "}
          </Text>
          <Link href="/(auth)/register" asChild>
            <TouchableOpacity>
              <Text style={[styles.registerLink, { color: colors.primary }]}>
                Create Account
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
    marginBottom: 32,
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
  welcomeText: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  formContainer: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 20,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: "500",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 8,
    gap: 10,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  footerText: {
    fontSize: 14,
  },
  registerLink: {
    fontSize: 14,
    fontWeight: "600",
  },
});
