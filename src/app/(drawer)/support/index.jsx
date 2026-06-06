import { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";
import { useTickets } from "../../../hooks/useSupport";
import Card from "../../../components/common/Card";
import LoadingIndicator from "../../../components/common/LoadingIndicator";
import EmptyState from "../../../components/common/EmptyState";
import Button from "../../../components/common/Button";
import StatusBadge from "../../../components/common/StatusBadge";
import Header from "../../../components/common/Header";
import { formatDate } from "../../../utils/formatting";

export default function SupportList() {
  const router = useRouter();
  const { colors } = useTheme();
  const { data: tickets, isLoading, refetch } = useTickets();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  if (isLoading) return <LoadingIndicator fullScreen />;

  const renderTicket = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/support/${item._id}`)}
    >
      <Card style={styles.ticketCard}>
        <View style={styles.ticketHeader}>
          <View style={styles.ticketIdContainer}>
            <Text style={[styles.ticketId, { color: colors.primary }]}>
              #{item.ticketId || item._id?.slice(-6)}
            </Text>
            <StatusBadge status={item.status} size="sm" />
          </View>
          <Text style={[styles.ticketDate, { color: colors.gray[400] }]}>
            {formatDate(item.createdAt)}
          </Text>
        </View>

        <Text
          style={[styles.ticketSubject, { color: colors.text }]}
          numberOfLines={1}
        >
          {item.subject}
        </Text>

        <View style={styles.ticketFooter}>
          <View style={styles.categoryBadge}>
            <Ionicons
              name="folder-outline"
              size={12}
              color={colors.gray[500]}
            />
            <Text style={[styles.categoryText, { color: colors.gray[500] }]}>
              {item.category}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.gray[400]} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Supports"
        showMenu={true}
        rightComponent={
          <TouchableOpacity
            onPress={() => router.push("/support/create")}
          >
            <Ionicons
              name="headset-outline"
              size={28}
              color={colors.primary}
            />
          </TouchableOpacity>
        }
      />
      <FlatList
        data={tickets}
        renderItem={renderTicket}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Button
              title="New Support Ticket"
              onPress={() => router.push("/support/create")}
              icon="add-outline"
              fullWidth
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            title="No support tickets"
            message="Create a ticket if you need help"
            actionTitle="Create Ticket"
            onAction={() => router.push("/support/create")}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 12,
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  ticketCard: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  ticketHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  ticketIdContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  ticketId: {
    fontSize: 14,
    fontWeight: "600",
  },
  ticketDate: {
    fontSize: 12,
  },
  ticketSubject: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 12,
  },
  ticketFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  categoryText: {
    fontSize: 12,
    textTransform: "capitalize",
  },
});
