// app/(tabs)/_layout.jsx
import { Tabs } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";
import useAuthStore from "../../../stores/authStore";

export default function TabsLayout() {
  const { colors } = useTheme();
  const { isAuthenticated } = useAuthStore();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray[400],
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 2,
          borderTopColor: colors.border,
          paddingBottom: 10,
          paddingTop: 8,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: "600",
        },
      }}
    >
     
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="plans"
        options={{
          headerShown: false,
          title: "Buy Gas",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="meter-gas-outline" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="delivery"
        options={{
          headerShown: false,
          title: "Delivery",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="truck-delivery-outline" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          headerShown: false,
          title: "Wallet",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={30} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
