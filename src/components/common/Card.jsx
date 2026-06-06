// import { View, TouchableOpacity } from 'react-native';

// export function Card({ children, className = '', onPress, ...props }) {
//   const CardComponent = onPress ? TouchableOpacity : View;

//   return (
//     <CardComponent
//       onPress={onPress}
//       className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 ${className}`}
//       activeOpacity={0.7}
//       {...props}
//     >
//       {children}
//     </CardComponent>
//   );
// }













// components/common/Card.jsx
import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

export default function Card({ 
  children, 
  onPress, 
  style,
  elevation = 'md',
  padding = 'lg',
}) {
  const { colors, borderRadius, shadows } = useTheme();

  const getElevation = () => {
    switch (elevation) {
      case 'sm': return shadows.sm;
      case 'lg': return shadows.lg;
      case 'xl': return shadows.xl;
      default: return shadows.md;
    }
  };

  const getPadding = () => {
    switch (padding) {
      case 'sm': return 12;
      case 'md': return 16;
      case 'none': return 0;
      default: return 20;
    }
  };

  const cardStyles = {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: getPadding(),
    ...getElevation(),
  };

  if (onPress) {
    return (
      <TouchableOpacity 
        onPress={onPress} 
        style={[cardStyles, styles.card, style]}
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[cardStyles, styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
});