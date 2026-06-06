export const validators = {
  required: (value) => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return 'This field is required';
    }
    return null;
  },

  email: (value) => {
    if (!value) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Invalid email address';
    return null;
  },

  phone: (value) => {
    if (!value) return 'Phone number is required';
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(value)) return 'Invalid phone number';
    return null;
  },

  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(value)) {
      return 'Password must contain uppercase, lowercase, number, and special character';
    }
    return null;
  },

  minLength: (min) => (value) => {
    if (value && value.length < min) {
      return `Minimum ${min} characters required`;
    }
    return null;
  },

  maxLength: (max) => (value) => {
    if (value && value.length > max) {
      return `Maximum ${max} characters allowed`;
    }
    return null;
  },

  numeric: (value) => {
    if (value && isNaN(Number(value))) return 'Must be a number';
    return null;
  },

  positiveNumber: (value) => {
    if (value && (isNaN(Number(value)) || Number(value) <= 0)) {
      return 'Must be a positive number';
    }
    return null;
  },
};

export function validateField(value, rules = []) {
  for (const rule of rules) {
    const error = typeof rule === 'function' ? rule(value) : rule;
    if (error) return error;
  }
  return null;
}

export function validateForm(values, validationRules) {
  const errors = {};
  
  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    const error = validateField(values[field], rules);
    if (error) errors[field] = error;
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}