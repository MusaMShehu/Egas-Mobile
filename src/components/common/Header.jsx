// // components/common/Header.jsx
// import React from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Platform,
// } from 'react-native';
// import { router } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useTheme } from '../../contexts/ThemeContext';

// export default function Header({ 
//   title, 
//   showBack = false, 
//   showRight = false,
//   rightIcon = 'cart-outline',
//   onRightPress,
//   rightBadge = 0,
// }) {
//   const { colors } = useTheme();
//   const insets = useSafeAreaInsets();

//   return (
//     <>
//       <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
//       <View style={[
//         styles.container,
//         {
//           backgroundColor: colors.surface,
//           paddingTop: Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight + 8,
//           borderBottomColor: colors.border,
//         }
//       ]}>
//         <View style={styles.content}>
//           {showBack ? (
//             <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
//               <Ionicons name="arrow-back" size={24} color={colors.text} />
//             </TouchableOpacity>
//           ) : (
//             <View style={styles.placeholder} />
//           )}

//           <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
//             {title}
//           </Text>

//           {showRight ? (
//             <TouchableOpacity onPress={onRightPress} style={styles.rightButton}>
//               <Ionicons name={rightIcon} size={24} color={colors.text} />
//               {rightBadge > 0 && (
//                 <View style={[styles.badge, { backgroundColor: colors.error }]}>
//                   <Text style={styles.badgeText}>
//                     {rightBadge > 99 ? '99+' : rightBadge}
//                   </Text>
//                 </View>
//               )}
//             </TouchableOpacity>
//           ) : (
//             <View style={styles.placeholder} />
//           )}
//         </View>
//       </View>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     borderBottomWidth: 1,
//   },
//   content: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     flex: 1,
//     textAlign: 'center',
//   },
//   backButton: {
//     padding: 4,
//   },
//   rightButton: {
//     padding: 4,
//   },
//   placeholder: {
//     width: 32,
//   },
//   badge: {
//     position: 'absolute',
//     top: -4,
//     right: -4,
//     minWidth: 18,
//     height: 18,
//     borderRadius: 9,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 4,
//   },
//   badgeText: {
//     color: '#fff',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
// });
























// components/common/Header.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';
import { router, useNavigation } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';
import { useCart } from '../../hooks/useCart';

export default function Header({
  title,
  showBack = false,
  showMenu = false,
  showCart = false,
  showRight = false,
  rightIcon = 'ellipsis-horizontal',
  rightComponent,
  onBackPress,
  onMenuPress,
  onRightPress,
  transparent = false,
  backgroundColor,
  backIcon = 'arrow-back',
}) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { getItemCount } = useCart();
  const cartCount = getItemCount();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  const handleMenu = () => {
    if (onMenuPress) {
      onMenuPress();
    } else {
      // Try to find drawer navigator in parent navigators
      let parent = navigation;
      while (parent) {
        if (parent.getParent) {
          const nextParent = parent.getParent();
          if (nextParent) {
            parent = nextParent;
            try {
              parent.dispatch(DrawerActions.openDrawer());
              return;
            } catch (e) {
              // Continue to next parent
            }
          } else {
            break;
          }
        } else {
          break;
        }
      }
      console.warn('No drawer navigator found in parent chain');
    }
  };

  const handleCartPress = () => {
    router.push('/(tabs)/cart');
  };

  const getBackgroundColor = () => {
    if (backgroundColor) return backgroundColor;
    if (transparent) return 'transparent';
    return colors.surface;
  };

  const getTextColor = () => {
    if (transparent && backgroundColor === 'transparent') {
      return '#fff';
    }
    return colors.text;
  };

  return (
    <>
      <StatusBar
        barStyle={transparent ? 'light-content' : 'dark-content'}
        backgroundColor={getBackgroundColor()}
      />
      <View
        style={[
          styles.headerContainer,
          {
            paddingTop: Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight,
            backgroundColor: getBackgroundColor(),
          },
        ]}
      >
        <View
          style={[
            styles.container,
            !transparent && styles.containerWithBorder,
            { borderBottomColor: colors.border },
          ]}
        >
          {/* Left Section */}
          <View style={styles.leftContainer}>
            {showBack && (
              <TouchableOpacity onPress={handleBack} style={styles.button} activeOpacity={0.7}>
                <Ionicons name={backIcon} size={24} color={getTextColor()} />
              </TouchableOpacity>
            )}
            
            {showMenu && !showBack && (
              <TouchableOpacity onPress={handleMenu} style={styles.button} activeOpacity={0.7}>
                <Ionicons name="menu-outline" size={24} color={getTextColor()} />
              </TouchableOpacity>
            )}
          </View>

          {/* Title Section */}
          <Text style={[styles.title, { color: getTextColor() }]} numberOfLines={1}>
            {title}
          </Text>

          {/* Right Section */}
          <View style={styles.rightContainer}>
            {showCart && (
              <TouchableOpacity onPress={handleCartPress} style={styles.button} activeOpacity={0.7}>
                <View>
                  <Ionicons name="cart-outline" size={24} color={getTextColor()} />
                  {cartCount > 0 && (
                    <View style={[styles.badge, { backgroundColor: colors.error }]}>
                      <Text style={styles.badgeText}>
                        {cartCount > 99 ? '99+' : cartCount}
                      </Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            )}
            
            {showRight && (
              <TouchableOpacity onPress={onRightPress} style={styles.button} activeOpacity={0.7}>
                <Ionicons name={rightIcon} size={24} color={getTextColor()} />
              </TouchableOpacity>
            )}
            
            {rightComponent}
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
  },
  containerWithBorder: {
    borderBottomWidth: 1,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 48,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 48,
    justifyContent: 'flex-end',
    gap: 8,
  },
  button: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});