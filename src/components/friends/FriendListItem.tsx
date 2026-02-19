import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Avatar } from '../ui/Avatar';
import { Friend } from '../../types/models';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

interface FriendListItemProps {
  friend: Friend;
  onPing: () => void;
}

export function FriendListItem({ friend, onPing }: FriendListItemProps) {
  return (
    <View style={styles.row}>
      <Avatar name={friend.user.displayName} size={44} online={friend.user.isOnline} />
      <View style={styles.info}>
        <Text style={styles.name}>{friend.user.displayName}</Text>
        <Text style={[styles.status, { color: friend.user.isOnline ? colors.green : colors.textDim }]}>
          {friend.user.isOnline ? '● Online' : '○ Offline'}
        </Text>
      </View>
      <TouchableOpacity style={styles.pingBtn} onPress={onPing} activeOpacity={0.7}>
        <Text style={styles.pingText}>Ping</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  info: { flex: 1, marginLeft: spacing.md },
  name: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  status: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  pingBtn: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  pingText: { fontSize: 13, fontWeight: '700', color: colors.accent },
});
