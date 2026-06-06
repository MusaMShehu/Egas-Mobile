// hooks/useSubscriptionStatus.js
import { useMemo } from 'react';

export const useSubscriptionStatus = (delivery) => {
  const subscription = delivery?.subscriptionId;
  
  const statusInfo = useMemo(() => {
    if (!subscription) {
      return {
        status: null,
        isActive: false,
        isPaused: false,
        isExpired: false,
        isCancelled: false,
        isPending: false,
        message: null,
        canProceed: true,
      };
    }
    
    const { status } = subscription;
    
    let message = null;
    let canProceed = true;
    
    switch (status) {
      case 'active':
        message = null;
        canProceed = true;
        break;
      case 'paused':
        message = 'Your subscription is paused. Delivery is on hold until you resume your subscription.';
        canProceed = false;
        break;
      case 'expired':
        message = 'Your subscription has expired. Please renew to continue receiving deliveries.';
        canProceed = false;
        break;
      case 'cancelled':
        message = 'Your subscription has been cancelled. Contact support for assistance.';
        canProceed = false;
        break;
      case 'pending':
        message = 'Your subscription payment is pending confirmation.';
        canProceed = false;
        break;
    }
    
    return {
      status,
      isActive: status === 'active',
      isPaused: status === 'paused',
      isExpired: status === 'expired',
      isCancelled: status === 'cancelled',
      isPending: status === 'pending',
      message,
      canProceed,
      subscription,
    };
  }, [subscription]);
  
  return statusInfo;
};