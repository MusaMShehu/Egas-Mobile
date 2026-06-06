// export const APP_NAME = 'E-GAS';
// export const PAYMENT_METHODS = {
//   WALLET: 'wallet',
//   PAYSTACK: 'paystack',
// };

// export const ORDER_STATUSES = {
//   PROCESSING: 'processing',
//   IN_TRANSIT: 'in-transit',
//   DELIVERED: 'delivered',
//   CANCELLED: 'cancelled',
// };

// export const SUBSCRIPTION_STATUSES = {
//   ACTIVE: 'active',
//   PAUSED: 'paused',
//   CANCELLED: 'cancelled',
//   EXPIRED: 'expired',
//   PENDING: 'pending',
// };

// export const FREQUENCIES = ['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'One-Time', 'Emergency'];

// export const TICKET_CATEGORIES = ['delivery', 'payment', 'product', 'account', 'other'];

// export const ROLES = {
//   USER: 'user',
//   ADMIN: 'admin',
//   DELIVERY: 'delivery',
//   SUPPORT: 'support',
// };























// constants/constants.js
export const STORAGE_KEYS = {
  TOKEN: 'egas_token',
  USER: 'egas_user',
  THEME: 'egas_theme',
  SETTINGS: 'egas_settings',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    LOGOUT: '/auth/logout',
  },
  USER: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    CHANGE_PASSWORD: '/users/change-password',
    DELETE_ACCOUNT: '/users/delete-account',
    PREFERENCES: '/users/preferences',
  },
  ORDERS: {
    LIST: '/orders',
    CREATE: '/orders',
    DETAIL: (id) => `/orders/${id}`,
    VERIFY: '/orders/verify',
  },
  SUBSCRIPTIONS: {
    LIST: '/subscriptions',
    CREATE: '/subscriptions',
    DETAIL: (id) => `/subscriptions/${id}`,
    PAUSE: (id) => `/subscriptions/${id}/pause`,
    RESUME: (id) => `/subscriptions/${id}/resume`,
    CANCEL: (id) => `/subscriptions/${id}/cancel`,
  },
  WALLET: {
    BALANCE: '/wallet/balance',
    HISTORY: '/wallet/history',
    TOPUP: '/wallet/topup',
    VERIFY: '/wallet/verify',
  },
  PRODUCTS: {
    LIST: '/products',
    DETAIL: (id) => `/products/${id}`,
  },
  CART: {
    GET: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update',
    REMOVE: '/cart/remove',
    CLEAR: '/cart/clear',
  },
  SUPPORT: {
    TICKETS: '/support/tickets',
    CREATE: '/support/tickets',
    DETAIL: (id) => `/support/tickets/${id}`,
    RESPOND: (id) => `/support/tickets/${id}/respond`,
    CLOSE: (id) => `/support/tickets/${id}/close`,
  },
  DASHBOARD: {
    STATS: '/dashboard/stats',
  },
};

export const TICKET_CATEGORIES = [
  'order',
  'delivery',
  'payment',
  'subscription',
  'account',
  'product',
  'other',
];

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
};

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  PAUSED: 'paused',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
};

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};