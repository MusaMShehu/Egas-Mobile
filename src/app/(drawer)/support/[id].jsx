// app/(tabs)/support/[id].jsx
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from '../../../contexts/ToastContext';
import { useTicket, useAddResponse, useCloseTicket } from '../../../hooks/useSupport';
import Card from '../../../components/common/Card';
import LoadingIndicator from '../../../components/common/LoadingIndicator';
import Button from '../../../components/common/Button';
import Avatar from '../../../components/common/Avatar';
import StatusBadge from '../../../components/common/StatusBadge';
import { formatDateTime } from '../../../utils/formatting';
import Header from '../../../components/common/Header';

export default function TicketDetail() {
  const { id } = useLocalSearchParams();
  const { colors } = useTheme();
  const { showToast } = useToast();
  const { data: ticket, isLoading } = useTicket(id);
  const addResponse = useAddResponse();
  const closeTicket = useCloseTicket();
  const [message, setMessage] = useState('');
  const [image, setImage] = useState(null);
  const [sending, setSending] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleSendReply = async () => {
    if (!message.trim() && !image) {
      showToast('Please enter a message', 'warning');
      return;
    }

    setSending(true);
    const formData = new FormData();
    if (message.trim()) formData.append('message', message.trim());
    
    if (image) {
      formData.append('image', {
        uri: image.uri,
        type: 'image/jpeg',
        name: 'reply-image.jpg',
      });
    }

    addResponse.mutate(
      { id, formData },
      {
        onSuccess: () => {
          setMessage('');
          setImage(null);
          showToast('Reply sent', 'success');
        },
        onError: (err) => {
          showToast(err.response?.data?.message || 'Failed to send reply', 'error');
        },
        onSettled: () => setSending(false),
      }
    );
  };

  const handleClose = () => {
    Alert.alert(
      'Close Ticket',
      'Are you sure you want to close this ticket?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Close', 
          onPress: () => {
            closeTicket.mutate(id, {
              onSuccess: () => {
                showToast('Ticket closed', 'success');
              },
              onError: () => showToast('Failed to close ticket', 'error'),
            });
          }
        },
      ]
    );
  };

  if (isLoading) return <LoadingIndicator fullScreen />;
  if (!ticket) return <Text style={styles.notFound}>Ticket not found</Text>;

  const isClosed = ticket.status === 'closed' || ticket.status === 'resolved';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title="Ticket Details" showBack={true} />
      <View style={styles.content}>
        {/* Ticket Info Card */}
        <Card style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <View style={styles.ticketIdContainer}>
              <Text style={[styles.ticketId, { color: colors.primary }]}>
                #{ticket.ticketId || ticket._id?.slice(-6)}
              </Text>
              <StatusBadge status={ticket.status} size="sm" />
            </View>
            <Text style={[styles.ticketDate, { color: colors.textSecondary }]}>
              {formatDateTime(ticket.createdAt)}
            </Text>
          </View>
          
          <Text style={[styles.ticketSubject, { color: colors.text }]}>{ticket.subject}</Text>
          <View style={styles.categoryBadge}>
            <Ionicons name="folder-outline" size={14} color={colors.gray[500]} />
            <Text style={[styles.categoryText, { color: colors.gray[500] }]}>
              {ticket.category}
            </Text>
          </View>
          
          <Text style={[styles.ticketDescription, { color: colors.textSecondary }]}>
            {ticket.description}
          </Text>
          
          {ticket.images?.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
              {ticket.images.map((img, index) => (
                <Image key={index} source={{ uri: img.url }} style={styles.ticketImage} />
              ))}
            </ScrollView>
          )}
        </Card>

        {/* Responses Section */}
        <Text style={[styles.responsesTitle, { color: colors.text }]}>
          Responses ({ticket.responses?.length || 0})
        </Text>
        
        {ticket.responses?.map((response, index) => (
          <Card key={index} style={styles.responseCard}>
            <View style={styles.responseHeader}>
              <View style={styles.responseUser}>
                <Avatar
                  source={response.user?.profileImage?.url}
                  name={`${response.user?.firstName} ${response.user?.lastName}`}
                  size={36}
                />
                <View style={styles.responseUserInfo}>
                  <View style={styles.responseUserNameContainer}>
                    <Text style={[styles.responseUserName, { color: colors.text }]}>
                      {response.user?.firstName} {response.user?.lastName}
                    </Text>
                    {response.isAdminResponse && (
                      <View style={[styles.staffBadge, { backgroundColor: colors.primary + '15' }]}>
                        <Text style={[styles.staffText, { color: colors.primary }]}>Staff</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.responseDate, { color: colors.textSecondary }]}>
                    {formatDateTime(response.createdAt)}
                  </Text>
                </View>
              </View>
            </View>
            <Text style={[styles.responseMessage, { color: colors.text }]}>
              {response.message}
            </Text>
            {response.images?.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.responseImageScroll}>
                {response.images.map((img, idx) => (
                  <Image key={idx} source={{ uri: img.url }} style={styles.responseImage} />
                ))}
              </ScrollView>
            )}
          </Card>
        ))}

        {/* Reply Section */}
        {!isClosed && (
          <Card style={styles.replyCard}>
            <Text style={[styles.replyTitle, { color: colors.text }]}>Add a Reply</Text>
            
            <TextInput
              style={[
                styles.replyInput,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Type your message here..."
              placeholderTextColor={colors.gray[400]}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />

            {image && (
              <View style={styles.imagePreviewContainer}>
                <Image source={{ uri: image.uri }} style={styles.imagePreview} />
                <TouchableOpacity
                  onPress={() => setImage(null)}
                  style={styles.removeImageButton}
                >
                  <Ionicons name="close-circle" size={24} color={colors.error} />
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.replyActions}>
              <TouchableOpacity onPress={pickImage} style={styles.attachButton}>
                <Ionicons name="attach-outline" size={24} color={colors.primary} />
                <Text style={[styles.attachText, { color: colors.primary }]}>Attach</Text>
              </TouchableOpacity>
              
              <View style={styles.replyButtons}>
                <Button
                  title="Send Reply"
                  onPress={handleSendReply}
                  loading={sending}
                  size="sm"
                />
                <Button
                  title="Close Ticket"
                  onPress={handleClose}
                  variant="danger"
                  size="sm"
                />
              </View>
            </View>
          </Card>
        )}

        {/* Reopen Button for Closed Tickets */}
        {isClosed && (
          <Button
            title="Reopen Ticket"
            onPress={() => {
              Alert.alert('Reopen Ticket', 'Are you sure you want to reopen this ticket?', [
                { text: 'Cancel', style: 'cancel' },
                { 
                  text: 'Reopen', 
                  onPress: () => {
                    // API call to reopen ticket
                    showToast('Ticket reopened', 'success');
                  }
                },
              ]);
            }}
            variant="outline"
            fullWidth
          />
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
    padding: 20,
    textAlign: 'center',
  },
  ticketCard: {
    marginBottom: 20,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ticketIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ticketId: {
    fontSize: 14,
    fontWeight: '600',
  },
  ticketDate: {
    fontSize: 12,
  },
  ticketSubject: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    textTransform: 'capitalize',
  },
  ticketDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  imageScroll: {
    flexDirection: 'row',
    marginTop: 8,
  },
  ticketImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
  },
  responsesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  responseCard: {
    marginBottom: 12,
  },
  responseHeader: {
    marginBottom: 12,
  },
  responseUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  responseUserInfo: {
    flex: 1,
  },
  responseUserNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  responseUserName: {
    fontSize: 14,
    fontWeight: '600',
  },
  staffBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  staffText: {
    fontSize: 10,
    fontWeight: '600',
  },
  responseDate: {
    fontSize: 11,
  },
  responseMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  responseImageScroll: {
    flexDirection: 'row',
    marginTop: 8,
  },
  responseImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
  },
  replyCard: {
    marginTop: 8,
  },
  replyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  replyInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  imagePreviewContainer: {
    position: 'relative',
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  replyActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  attachButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  attachText: {
    fontSize: 14,
    fontWeight: '500',
  },
  replyButtons: {
    flexDirection: 'row',
    gap: 8,
  },
});