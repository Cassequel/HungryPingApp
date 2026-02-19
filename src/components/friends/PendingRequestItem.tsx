import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { FriendRequest } from '../../types/models';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';
import { timeAgo } from '../../utils/formatTime';

interface PendingRequestItemProps {
  request: FriendRequest;
  onAccept: () => void;
  onReject: () => void;
  loading?: boolean;
}

export function PendingRequestItem({
  request,
  onAccept,
  onReject,
  loading,
}: PendingRequestItemProps) {
  return (
    <View style={styles.card}>
      <Avatar name={request.user.displayName} size={44} />
      <View style={styles.info}>
        <Text style={styles.name}>{request.user.displayName}</Text>
        <Text style={styles.username}>@{request.user.username}</Text>
        <Text style={styles.time}>{timeAgo(request.createdAt)}</Text>
      </View>
      <TouchableOpacity style={styles.acceptBtn} onPress={onAccept} disabled={loading} activeOpacity={0.7}>
        <Ionicons name="checkmark" size={18} color="#fff" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.rejectBtn} onPress={onReject} disabled={loading} activeOpacity={0.7}>
        <Ionicons name="close" size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.yellowSoft,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: `${colors.yellow}40`,
  },
  info: { flex: 1, marginLeft: spacing.md },
  name: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  username: { fontSize: 12, color: colors.textMuted },
  time: { fontSize: 11, color: colors.textDim, marginTop: 2 },
  acceptBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  rejectBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
