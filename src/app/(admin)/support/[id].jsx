// app/(admin)/support/[id].jsx
import { View, Text, ScrollView, Alert, StyleSheet, TextInput, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supportAPI } from '../../../api/endpoints';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import Button from '../../../components/common/Button';
import StatusBadge from '../../../components/common/StatusBadge';
import Avatar from '../../../components/common/Avatar';
import { formatDateTime } from '../../../utils/formatting';

const TICKET_STATUSES = ['open', 'in-progress', 'resolved', 'closed'];

export default function AdminTicketDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [replyMessage, setReplyMessage] = useState('');

  const { data: ticket, isLoading } = useQuery({
    queryKey: ['admin-ticket', id],
    queryFn: () => supportAPI.getTicket(id).then(res => res.data.data),
    enabled: !!id,
  });

  const addResponse = useMutation({
    mutationFn: ({ id, formData }) => supportAPI.addResponse(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-ticket', id] });
      setReplyMessage('');
      showToast('Reply sent', 'success');
    },
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) => supportAPI.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-ticket', id] });
      queryClient.invalidateQueries({ queryKey: ['admin-tickets'] });
      showToast('Status updated', 'success');
    },
  });

  const handleReply = () => {
    if (!replyMessage.trim()) {
      showToast('Please enter a message', 'warning');
      return;
    }
    const formData = new FormData();
    formData.append('message', replyMessage);
    addResponse.mutate({ id, formData });
  };

  const handleStatusChange = (newStatus) => {
    Alert.alert(
      'Update Status',
      `Change ticket status to ${newStatus}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Update', onPress: () => updateStatus.mutate({ id, status: newStatus }) },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!ticket) return (
    <View style={[styles.notFound, { backgroundColor: colors.background }]}>
      <Text style={[styles.notFoundText, { color: colors.text }]}>Ticket not found</Text>
    </View>
  );

  const StatusButton = ({ status, label }) => (
    <TouchableOpacity
      onPress={() => handleStatusChange(status)}
      style={[
        styles.statusButton,
        {
          backgroundColor: ticket.status === status ? colors.primary : colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.statusButtonText,
          { color: ticket.status === status ? '#fff' : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const isClosed = ticket.status === 'resolved' || ticket.status === 'closed';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Ticket Info */}
        <Card style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <View>
              <Text style={[styles.ticketSubject, { color: colors.text }]}>{ticket.subject}</Text>
              <View style={styles.ticketMeta}>
                <StatusBadge status={ticket.status} size="sm" />
                <Text style={[styles.ticketCategory, { color: colors.textSecondary, textTransform: 'capitalize' }]}>
                  {ticket.category}
                </Text>
              </View>
            </View>
            <Text style={[styles.ticketDate, { color: colors.textSecondary }]}>
              {formatDateTime(ticket.createdAt)}
            </Text>
          </View>
        </Card>

        {/* Customer Info */}
        <Card style={styles.customerCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Customer</Text>
          <View style={styles.customerInfo}>
            <Avatar
              source={ticket.user?.profileImage?.url}
              name={`${ticket.user?.firstName} ${ticket.user?.lastName}`}
              size={50}
            />
            <View style={styles.customerDetails}>
              <Text style={[styles.customerName, { color: colors.text }]}>
                {ticket.user?.firstName} {ticket.user?.lastName}
              </Text>
              <Text style={[styles.customerEmail, { color: colors.textSecondary }]}>
                {ticket.user?.email}
              </Text>
              <Text style={[styles.customerPhone, { color: colors.textSecondary }]}>
                {ticket.user?.phone}
              </Text>
            </View>
          </View>
        </Card>

        {/* Description */}
        <Card style={styles.descriptionCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Description</Text>
          <Text style={[styles.descriptionText, { color: colors.textSecondary }]}>
            {ticket.description}
          </Text>
        </Card>

        {/* Attachments */}
        {ticket.images?.length > 0 && (
          <Card style={styles.attachmentsCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Attachments</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {ticket.images.map((img, index) => (
                <Image key={index} source={{ uri: img.url }} style={styles.attachmentImage} />
              ))}
            </ScrollView>
          </Card>
        )}

        {/* Responses */}
        <Card style={styles.responsesCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Responses ({ticket.responses?.length || 0})
          </Text>
          {ticket.responses?.length === 0 && (
            <Text style={[styles.noResponses, { color: colors.textSecondary }]}>
              No responses yet
            </Text>
          )}
          {ticket.responses?.map((response, index) => (
            <View key={index} style={[styles.responseItem, { borderBottomColor: colors.border }]}>
              <View style={styles.responseHeader}>
                <Avatar
                  source={response.user?.profileImage?.url}
                  name={`${response.user?.firstName} ${response.user?.lastName}`}
                  size={32}
                />
                <View style={styles.responseUserInfo}>
                  <View style={styles.responseUserNameContainer}>
                    <Text style={[styles.responseUserName, { color: colors.text }]}>
                      {response.user?.firstName} {response.user?.lastName}
                    </Text>
                    {response.isAdminResponse && (
                      <View style={[styles.adminBadge, { backgroundColor: colors.primary + '15' }]}>
                        <Text style={[styles.adminBadgeText, { color: colors.primary }]}>Admin</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.responseDate, { color: colors.textSecondary }]}>
                    {formatDateTime(response.createdAt)}
                  </Text>
                </View>
              </View>
              <Text style={[styles.responseMessage, { color: colors.textSecondary }]}>
                {response.message}
              </Text>
            </View>
          ))}
        </Card>

        {/* Update Status */}
        <Card style={styles.statusCard}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Update Status</Text>
          <View style={styles.statusButtons}>
            {TICKET_STATUSES.map(status => (
              <StatusButton key={status} status={status} label={status} />
            ))}
          </View>
        </Card>

        {/* Reply Section */}
        {!isClosed && (
          <Card style={styles.replyCard}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Reply to Customer</Text>
            <TextInput
              style={[
                styles.replyInput,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Type your reply here..."
              placeholderTextColor={colors.gray[400]}
              value={replyMessage}
              onChangeText={setReplyMessage}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
            <Button
              title="Send Reply"
              onPress={handleReply}
              loading={addResponse.isPending}
              fullWidth
              style={styles.replyButton}
            />
          </Card>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
  },
  ticketCard: {
    marginBottom: 16,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  ticketSubject: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  ticketMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ticketCategory: {
    fontSize: 13,
  },
  ticketDate: {
    fontSize: 12,
  },
  customerCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  customerDetails: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  customerEmail: {
    fontSize: 13,
    marginBottom: 2,
  },
  customerPhone: {
    fontSize: 13,
  },
  descriptionCard: {
    marginBottom: 16,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
  },
  attachmentsCard: {
    marginBottom: 16,
  },
  attachmentImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
  },
  responsesCard: {
    marginBottom: 16,
  },
  noResponses: {
    textAlign: 'center',
    paddingVertical: 20,
  },
  responseItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  responseUserInfo: {
    flex: 1,
  },
  responseUserNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  responseUserName: {
    fontSize: 14,
    fontWeight: '600',
  },
  adminBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  adminBadgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  responseDate: {
    fontSize: 11,
  },
  responseMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 42,
  },
  statusCard: {
    marginBottom: 16,
  },
  statusButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    minWidth: 80,
  },
  statusButtonText: {
    fontSize: 13,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  replyCard: {
    marginBottom: 16,
  },
  replyInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 120,
    fontSize: 14,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  replyButton: {
    marginTop: 8,
  },
});