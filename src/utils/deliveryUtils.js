// utils/deliveryUtils.js
import { formatDate } from './formatting';

// Calculate if delivery is overdue
export const isDeliveryOverdue = (deliveryDate, status) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const delivery = new Date(deliveryDate);
  delivery.setHours(0, 0, 0, 0);
  
  const overdueStatuses = ['pending', 'assigned', 'accepted', 'out_for_delivery'];
  return delivery < today && overdueStatuses.includes(status);
};

// Calculate if delivery is today
export const isDeliveryToday = (deliveryDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const delivery = new Date(deliveryDate);
  delivery.setHours(0, 0, 0, 0);
  return delivery.getTime() === today.getTime();
};

// Get delivery status display text
export const getDeliveryStatusText = (status) => {
  const statusMap = {
    pending: 'Pending',
    assigned: 'Assigned to Agent',
    accepted: 'Agent Accepted',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    failed: 'Delivery Failed',
    cancelled: 'Cancelled',
    paused: 'Paused',
  };
  return statusMap[status] || status;
};

// Get delivery status color
export const getDeliveryStatusColor = (status) => {
  const colorMap = {
    pending: '#F59E0B',
    assigned: '#3B82F6',
    accepted: '#8B5CF6',
    out_for_delivery: '#F59E0B',
    delivered: '#10B981',
    failed: '#EF4444',
    cancelled: '#6B7280',
    paused: '#F59E0B',
  };
  return colorMap[status] || '#6B7280';
};

// Calculate delivery progress percentage
export const getDeliveryProgress = (status) => {
  const steps = ['pending', 'assigned', 'accepted', 'out_for_delivery', 'delivered'];
  const currentIndex = steps.indexOf(status);
  if (currentIndex === -1) return 0;
  return ((currentIndex + 1) / steps.length) * 100;
};

// Format delivery address short
export const formatAddressShort = (address, maxLength = 40) => {
  if (!address) return '';
  if (address.length <= maxLength) return address;
  return address.substring(0, maxLength) + '...';
};

// Check if customer confirmation is needed
export const needsCustomerConfirmation = (delivery) => {
  return (
    delivery.status === 'delivered' &&
    !delivery.customerConfirmation?.confirmed &&
    delivery.customerConfirmation?.required !== false
  );
};

// Calculate remnant eligibility
export const getRemnantEligibility = (remnant) => {
  if (!remnant) {
    return { eligible: false, reason: 'No remnant data' };
  }
  
  if (remnant.accumulatedKg < 6) {
    return { 
      eligible: false, 
      reason: `Need ${6 - remnant.accumulatedKg}kg more to request delivery`,
      neededKg: 6 - remnant.accumulatedKg,
    };
  }
  
  if (!remnant.customerConfirmation?.confirmed) {
    return { 
      eligible: false, 
      reason: 'Please confirm your remnant entries first',
    };
  }
  
  const pendingConfirmation = remnant.partialDeliveries?.some(pd => !pd.confirmed);
  if (pendingConfirmation) {
    return { 
      eligible: false, 
      reason: 'Please confirm pending partial deliveries',
    };
  }
  
  return { eligible: true, reason: 'Ready for delivery' };
};