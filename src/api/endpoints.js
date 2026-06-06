import apiClient from './client';

// ===================== AUTH =====================
export const authAPI = {
  register: (formData) =>
    apiClient.post('/auth/register-mobile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  login: (credentials) =>
    apiClient.post('/auth/login-mobile', credentials),
  logout: () =>
    apiClient.post('/auth/logout'),
  refreshToken: (refreshToken) =>
    apiClient.post('/auth/refresh-mobile', { refreshToken }),
  getProfile: () =>
    apiClient.get('/auth/me'),
  updateProfile: (data) =>
    apiClient.put('/auth/profile', data),
  updatePassword: (data) =>
    apiClient.put('/auth/updatepassword', data),
  forgotPassword: (email) =>
    apiClient.post('/auth/forgotpassword', { email }),
  resetPassword: (token, password) =>
    apiClient.put(`/auth/resetpassword/${token}`, { password }),
  updatePreferences: (data) =>
    apiClient.put('/auth/profile/preferences', data),
  verifyEmail: (token, userId) =>
    apiClient.get(`/auth/verifyemail/${token}?userId=${userId}`),
  sendVerificationEmail: () =>
    apiClient.post('/auth/verifyemail'),
};



// ===================== SUBSCRIPTION PLANS =====================
export const subscriptionPlanAPI = {
  getAll: () =>
    apiClient.get('/subscription-plans'),
  getById: (id) =>
    apiClient.get(`/subscription-plans/${id}`),
  getByType: (type) =>
    apiClient.get(`/subscription-plans/type/${type}`),
  getPopular: () =>
    apiClient.get('/subscription-plans/popular'),
  calculatePrice: (id, data) =>
    apiClient.post(`/subscription-plans/${id}/calculate-price`, data),
};


// ===================== SUBSCRIPTIONS =====================
export const subscriptionAPI = {
  getAll: (params) =>
    apiClient.get('/subscriptions', { params }),
  getMySubscriptions: () =>
    apiClient.get('/subscriptions/my-subscriptions'),
  getById: (id) =>
    apiClient.get(`/subscriptions/${id}`),
  create: (data) =>
    apiClient.post('/subscriptions', data),
  verify: (reference) => {
    if (!reference) {
      return Promise.reject(new Error('Reference is required for verification'));
    }
    return apiClient.get(`/subscriptions/verify?reference=${encodeURIComponent(reference)}`);
  },
  update: (id, data) =>
    apiClient.put(`/subscriptions/${id}`, data),
  pause: (id) =>
    apiClient.put(`/subscriptions/${id}/pause`),
  resume: (id) =>
    apiClient.put(`/subscriptions/${id}/resume`),
  cancel: (id) =>
    apiClient.put(`/subscriptions/${id}/cancel-my`),
  renew: (id) =>
    apiClient.post(`/subscriptions/${id}/renew`),
  getDeliveries: (id, params) =>
    apiClient.get(`/subscriptions/${id}/deliveries`, { params }),
  getAnalytics: () =>
    apiClient.get('/subscriptions/analytics'),
  checkStatus: (id) =>
    apiClient.get(`/subscriptions/${id}/status`),
  getPaymentHistory: (id) =>
    apiClient.get(`/subscriptions/${id}/payments`),
};


// ===================== DELIVERIES =====================
export const deliveryAPI = {
  getDeliveriesBySubscription: (subscriptionId, params) =>
    apiClient.get(`/delivery/deliveries-by-subscriptions`, { params: { subscriptionId, ...params } }),
  
  getDeliveryPauseHistory: (deliveryId) =>
    apiClient.get(`/delivery/delivery-pause-history/${deliveryId}`),
  
  syncDeliveryWithSubscription: (deliveryId) =>
    apiClient.post(`/delivery/${deliveryId}/sync-subscription`),
  
  getMyDeliveries: (params) =>
    apiClient.get('/delivery/my-deliveries', { params }),
  
  getDelivery: (id) =>
    apiClient.get(`/delivery/${id}`),
  
  confirmDelivery: (id, data) =>
    apiClient.put(`/delivery/${id}/confirm`, data),
  
  getNextDelivery: () =>
    apiClient.get('/delivery/next-delivery'),
  
  getMyRemnant: () =>
    apiClient.get('/delivery/remnant/my-remnant'),
  
  confirmRemnantEntry: (data) =>
    apiClient.put(`/delivery/remnant/${data.id}/confirm`, { notes: data.notes }),
  
  requestRemnantDelivery: (data) =>
    apiClient.post('/delivery/remnant/request-delivery', data),
};


// ===================== WALLET =====================
// export const walletAPI = {
//   getBalance: () =>
//     apiClient.get('/payments/wallet/balance'),
  
//   topup: (amount) =>
//     apiClient.post('/payments/wallet/topup', { amount }),
  
//   verifyTopup: (reference) =>
//     apiClient.get(`/payments/wallet/verify`, { params: { reference } }),
  
//   getHistory: (page = 1, limit = 10) =>
//     apiClient.get('/payments/wallet/history', { params: { page, limit } }),
// };
// ===================== WALLET =====================
export const walletAPI = {
  getBalance: () =>
    apiClient.get('/payments/wallet/balance'),
  
  topup: (amount) => {
    // console.log('Topup API called with amount:', amount);
    // Ensure amount is a number
    const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    return apiClient.post('/payments/wallet/topup', { amount: numericAmount });
  },
  
  verifyTopup: (reference) => {
    // console.log('Verify API called with reference:', reference);
    if (!reference) {
      return Promise.reject(new Error('Reference is required for verification'));
    }
    return apiClient.get(`/payments/wallet/verify`, { params: { reference } });
  },
  
  getHistory: (page = 1, limit = 10) => {
    // console.log('Get history called with page:', page, 'limit:', limit);
    return apiClient.get('/payments/wallet/history', { params: { page, limit } });
  },
};

// ===================== SUPPORT =====================
export const supportAPI = {
  getTickets: (params) =>
    apiClient.get('/support', { params }),
  getTicket: (id) =>
    apiClient.get(`/support/${id}`),
  createTicket: (formData) =>
    apiClient.post('/support', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  addResponse: (id, formData) =>
    apiClient.put(`/support/${id}/response`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateStatus: (id, status) =>
    apiClient.put(`/support/${id}/status`, { status }),
  closeTicket: (id) =>
    apiClient.put(`/support/${id}/close`),
};

// ===================== DASHBOARD =====================
export const dashboardAPI = {
  getStats: () =>
    apiClient.get('/dashboard/overview'),
};

// ===================== SETTINGS =====================
export const settingsAPI = {
  getSettings: () =>
    apiClient.get('/settings'),
  updateSettings: (data) =>
    apiClient.put('/settings', data),
  exportData: () =>
    apiClient.get('/settings/export-data'),
  deleteAccount: () =>
    apiClient.delete('/settings/delete-account'),
};

// ===================== ADMIN =====================
export const adminAPI = {
  // Dashboard
  getDashboardStats: () =>
    apiClient.get('/admin/dashboard'),
  
  // Users
  getUsers: (params) =>
    apiClient.get('/users', { params }),
  getUser: (id) =>
    apiClient.get(`/users/${id}`),
  createUser: (data) =>
    apiClient.post('/users', data),
  updateUser: (id, data) =>
    apiClient.put(`/users/${id}`, data),
  deleteUser: (id) =>
    apiClient.delete(`/users/${id}`),
  
  // Orders
  getOrders: (params) =>
    apiClient.get('/orders', { params }),
  getOrder: (id) =>
    apiClient.get(`/orders/${id}`),
  updateOrder: (id, data) =>
    apiClient.put(`/orders/${id}`, data),
  deleteOrder: (id) =>
    apiClient.delete(`/orders/${id}`),
  
  // Subscriptions
  getSubscriptions: (params) =>
    apiClient.get('/subscriptions', { params }),
  updateSubscription: (id, data) =>
    apiClient.put(`/subscriptions/${id}`, data),
  
  // Products
  getProducts: () =>
    apiClient.get('/products'),
  createProduct: (data) =>
    apiClient.post('/products', data),
  updateProduct: (id, data) =>
    apiClient.put(`/products/${id}`, data),
  deleteProduct: (id) =>
    apiClient.delete(`/products/${id}`),
  
  // Subscription Plans
  getPlans: () =>
    apiClient.get('/subscription-plans'),
  createPlan: (data) =>
    apiClient.post('/subscription-plans', data),
  updatePlan: (id, data) =>
    apiClient.put(`/subscription-plans/${id}`, data),
  deletePlan: (id) =>
    apiClient.delete(`/subscription-plans/${id}`),
  
  // Support
  getTickets: (params) =>
    apiClient.get('/support', { params }),
  updateTicketStatus: (id, status) =>
    apiClient.put(`/support/${id}/status`, { status }),
  
  // Delivery
  getDeliveries: (params) =>
    apiClient.get('/subscriptions/deliveries/all', { params }),
};
