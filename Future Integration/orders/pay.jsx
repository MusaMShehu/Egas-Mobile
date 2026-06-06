// app/(tabs)/orders/pay.jsx
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useVerifyOrder } from '../../../hooks/useOrders';
import { useState } from 'react';

export default function OrderPayment() {
  const { url, reference } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const verifyOrder = useVerifyOrder();
  const [isVerifying, setIsVerifying] = useState(false);

  const handleNavigationChange = async (navState) => {
    const { url: currentUrl } = navState;
    
    if (
      currentUrl.includes('/orders/verify') ||
      currentUrl.includes('/payment/callback') ||
      currentUrl.includes('success')
    ) {
      if (!isVerifying) {
        setIsVerifying(true);
        try {
          await verifyOrder.mutateAsync(reference);
          showToast('Payment successful! Order placed.', 'success');
          router.replace('/(tabs)/orders');
        } catch (error) {
          showToast('Payment verification failed', 'error');
          setIsVerifying(false);
        }
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <WebView
        source={{ uri: url }}
        onNavigationStateChange={handleNavigationChange}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        )}
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});