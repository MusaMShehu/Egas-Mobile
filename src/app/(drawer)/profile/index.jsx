import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";
import useAuthStore from "../../../stores/authStore";
import Card from "../../../components/common/Card";
import Avatar from "../../../components/common/Avatar";
import Button from "../../../components/common/Button";
import Divider from "../../../components/common/Divider";
import Header from "../../../components/common/Header";

export default function Profile() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: () => logout() },
    ]);
  };

  const menuItems = [
    {
      id: "edit",
      title: "Edit Profile",
      icon: "person-outline",
      route: "/profile/edit",
    },
    {
      id: "password",
      title: "Change Password",
      icon: "lock-closed-outline",
      route: "/profile/change-password",
    },
    {
      id: "preferences",
      title: "Notification Preferences",
      icon: "notifications-outline",
      route: "/profile/preferences",
    },
    {
      id: "settings",
      title: "Settings",
      icon: "settings-outline",
      route: "/profile/settings",
    },
    {
      id: "delete",
      title: "Delete Account",
      icon: "trash-outline",
      route: "/profile/delete-account",
      danger: true,
    },
  ];

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "Not provided";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Format gender for display
  const formatGender = (gender) => {
    if (!gender) return "Not provided";
    return gender.charAt(0).toUpperCase() + gender.slice(1);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <Header
        title="Profile"
        showMenu={true}
        rightComponent={
          <TouchableOpacity onPress={() => router.push("/profile/edit")}>
            <MaterialCommunityIcons
              name="account-edit-outline"
              size={28}
              color={colors.primary}
            />
          </TouchableOpacity>
        }
      />

      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerContent}>
          <Avatar
            source={user?.profileImage?.secure_url}
            name={`${user?.firstName} ${user?.lastName}`}
            size={80}
          />
          <Text style={styles.userName}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <View
            style={[
              styles.roleBadge,
              { backgroundColor: "rgba(255,255,255,0.2)" },
            ]}
          >
            <Text style={styles.roleText}>{user?.role || "User"}</Text>
          </View>
        </View>
      </View>

      {/* Personal Information Card */}
      <Card style={styles.infoCard}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Personal Information
        </Text>
        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={20} color={colors.gray[500]} />
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
            Phone:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user?.phone || "Not provided"}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons
            name="calendar-outline"
            size={20}
            color={colors.gray[500]}
          />
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
            Date of Birth:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {formatDate(user?.dob)}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="people-outline" size={20} color={colors.gray[500]} />
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
            Gender:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {formatGender(user?.gender)}
          </Text>
        </View>
      </Card>

      {/* Address Information Card */}
      <Card style={styles.infoCard}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Address Information
        </Text>
        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={20}
            color={colors.gray[500]}
          />
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
            Address:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user?.address || "Not provided"}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons
            name="business-outline"
            size={20}
            color={colors.gray[500]}
          />
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
            City:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user?.city || "Not provided"}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="map-outline" size={20} color={colors.gray[500]} />
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
            State:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user?.state || "Not provided"}
          </Text>
        </View>
        {user?.gpsCoordinates && (
          <View style={styles.infoRow}>
            <Ionicons
              name="navigate-outline"
              size={20}
              color={colors.gray[500]}
            />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
              GPS:
            </Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>
              {user.gpsCoordinates.coordinates[1]?.toFixed(6)},{" "}
              {user.gpsCoordinates.coordinates[0]?.toFixed(6)}
            </Text>
          </View>
        )}
      </Card>

      {/* Menu Items */}
      <View style={[styles.menuContainer, { backgroundColor: colors.surface }]}>
        {menuItems.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              onPress={() => router.push(item.route)}
              style={styles.menuItem}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={item.danger ? colors.error : colors.gray[600]}
                />
                <Text
                  style={[
                    styles.menuItemText,
                    { color: item.danger ? colors.error : colors.text },
                  ]}
                >
                  {item.title}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.gray[400]}
              />
            </TouchableOpacity>
            {index < menuItems.length - 1 && <Divider marginVertical={0} />}
          </React.Fragment>
        ))}
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="danger"
          icon="log-out-outline"
          fullWidth
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    alignItems: "center",
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 12,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 8,
  },
  roleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  roleText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  infoCard: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    flexWrap: "wrap",
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 12,
    marginRight: 8,
    minWidth: 45,
  },
  infoValue: {
    fontSize: 14,
    flex: 1,
  },
  menuContainer: {
    margin: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
  },
  logoutContainer: {
    marginHorizontal: 16,
    marginBottom: 32,
  },
});
