import { Alert } from 'react-native';
import Toast from 'react-native-toast-message';

export function handleError(error, options = {}) {
  const {
    showAlert = false,
    showToast = true,
    defaultMessage = 'An unexpected error occurred',
    onError,
  } = options;

  let message = defaultMessage;

  if (error.response) {
    // Server responded with error
    const data = error.response.data;
    message = data.message || data.error || `Server error: ${error.response.status}`;
    
    // Handle validation errors
    if (error.response.status === 400 && data.errors) {
      message = Array.isArray(data.errors)
        ? data.errors.map(e => e.message || e).join('\n')
        : data.errors;
    }
    
    // Handle authentication errors
    if (error.response.status === 401) {
      message = 'Session expired. Please login again.';
    }
    
    // Handle forbidden
    if (error.response.status === 403) {
      message = 'You do not have permission to perform this action.';
    }
    
    // Handle not found
    if (error.response.status === 404) {
      message = 'Resource not found.';
    }
    
    // Handle rate limit
    if (error.response.status === 429) {
      message = 'Too many requests. Please try again later.';
    }
    
    // Handle server error
    if (error.response.status >= 500) {
      message = 'Server error. Please try again later.';
    }
  } else if (error.request) {
    // Network error
    message = 'Network error. Please check your internet connection.';
  } else if (error.message) {
    message = error.message;
  }

  if (showToast) {
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: message,
      visibilityTime: 4000,
    });
  }

  if (showAlert) {
    Alert.alert('Error', message);
  }

  if (onError && typeof onError === 'function') {
    onError(error, message);
  }

  console.error('Error:', error);
  return message;
}

export function handleSuccess(message, options = {}) {
  const {
    showToast = true,
    showAlert = false,
    onSuccess,
  } = options;

  if (showToast) {
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: message,
      visibilityTime: 3000,
    });
  }

  if (showAlert) {
    Alert.alert('Success', message);
  }

  if (onSuccess && typeof onSuccess === 'function') {
    onSuccess(message);
  }
}