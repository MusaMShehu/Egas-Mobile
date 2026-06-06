// app/(drawer)/_layout.jsx
import { Drawer } from "expo-router/drawer";
import "react-native-reanimated";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { router, usePathname } from "expo-router";
import { useTheme } from "../../contexts/ThemeContext";
import { useToast } from "../../contexts/ToastContext";
import useAuthStore from "../../stores/authStore";
import Avatar from "../../components/common/Avatar";

function CustomDrawerContent({ navigation }) {
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { user, logout } = useAuthStore();
  const pathname = usePathname();

  const menuItems = [
    {
      name: "home",
      title: "Home",
      icon: "home-outline",
      path: "/(tabs)",
    },
    {
      name: "subscriptions",
      title: "Subscriptions",
      icon: "calendar-outline",
      path: "/subscriptions",
    },
    {
      name: "delivery",
      title: "Deliveries",
      icon: ({ color, size }) => (
        <MaterialCommunityIcons
          name="truck-delivery-outline"
          size={size}
          color={color}
        />
      ),
      path: "/(tabs)/delivery",
    },
    {
      name: "profile",
      title: "Profile",
      icon: "person-outline",
      path: "/profile",
    },
    {
      name: "settings",
      title: "Settings",
      icon: "settings-outline",
      path: "/profile/settings",
    },
    {
      name: "support",
      title: "Support",
      icon: "headset-outline",
      path: "/support",
    },
  ];

  const isActive = (path) => {
    if (path === "/(tabs)") {
      return pathname === "/" || pathname === "/(tabs)";
    }
    return pathname.startsWith(path);
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          showToast("Logged out successfully", "success");
          navigation.closeDrawer();
        },
      },
    ]);
  };

  const getInitials = () => {
    if (!user?.firstName && !user?.lastName) return "U";
    return `${user?.firstName?.charAt(0) || ""}${user?.lastName?.charAt(0) || ""}`.toUpperCase();
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View
        style={[styles.drawerContainer, { backgroundColor: colors.surface }]}
      >
        {/* User Profile Header */}
        <View
          style={[styles.drawerHeader, { borderBottomColor: colors.border }]}
        >
          <View style={styles.profileSection}>
            <Avatar
              source={user?.profileImage?.secure_url}
              name={`${user?.firstName} ${user?.lastName}`}
              size={60}
            />
            <View style={styles.userInfo}>
              <Text style={[styles.userName, { color: colors.text }]}>
                {user?.firstName} {user?.lastName}
              </Text>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
                {user?.email || "user@egas.com"}
              </Text>
              <View
                style={[
                  styles.roleBadge,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <Text style={[styles.roleText, { color: colors.primary }]}>
                  {user?.role || "Customer"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={[
                styles.drawerItem,
                isActive(item.path) && [
                  styles.drawerItemActive,
                  { backgroundColor: colors.primary + "10" },
                ],
              ]}
              onPress={() => {
                navigation.closeDrawer();
                router.push(item.path);
              }}
            >
             
              {typeof item.icon === "function" ? (
                item.icon({
                  color: isActive(item.path)
                    ? colors.primary
                    : colors.gray[600],
                  size: 22,
                })
              ) : (
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={
                    isActive(item.path) ? colors.primary : colors.gray[600]
                  }
                />
              )}
              <Text
                style={[
                  styles.drawerItemText,
                  {
                    color: isActive(item.path) ? colors.primary : colors.text,
                  },
                ]}
              >
                {item.title}
              </Text>
              {isActive(item.path) && (
                <View
                  style={[
                    styles.activeIndicator,
                    { backgroundColor: colors.primary },
                  ]}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ flex: 1 }} />

        {/* App Version and Logout */}
        <View style={[styles.footerSection, { borderTopColor: colors.border }]}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>
            E-GAS v1.0.0
          </Text>
          <TouchableOpacity
            style={[styles.drawerItem, styles.logoutItem]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={22} color={colors.error} />
            <Text style={[styles.drawerItemText, { color: colors.error }]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

export default function DrawerLayout() {
  const { colors } = useTheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={CustomDrawerContent}
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            width: 280,
            backgroundColor: colors.surface,
          },
          drawerType: "front",
          overlayColor: "rgba(0,0,0,0.5)",
          swipeEnabled: true,
        }}
      >
        <Drawer.Screen name="(tabs)" options={{ drawerLabel: "Home" }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    paddingTop: 20,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    marginBottom: 8,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 12,
    marginBottom: 6,
  },
  roleBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  roleText: {
    fontSize: 10,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  menuSection: {
    flex: 1,
    paddingTop: 8,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 14,
    position: "relative",
  },
  drawerItemActive: {
    borderRightWidth: 3,
    borderRightColor: "#2E8B57",
  },
  drawerItemText: {
    fontSize: 15,
    fontWeight: "500",
    flex: 1,
  },
  activeIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
  },
  footerSection: {
    borderTopWidth: 1,
    paddingTop: 16,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  versionText: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 12,
  },
  logoutItem: {
    paddingHorizontal: 0,
    paddingVertical: 12,
  },
});
