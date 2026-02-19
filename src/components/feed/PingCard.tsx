import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';
import { PingFeedItem, PingResponse } from '../../types/models';
import { timeAgo, timeRemaining } from '../../utils/formatTime';

interface PingCardProps {
  ping: PingFeedItem;
  onRespond: (pingId: string, response: PingResponse) => void;
}

export function PingCard({ ping, onRespond }: PingCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isExpired = new Date(ping.expiresAt) <= new Date();
  const total = ping.responses.joined + ping.responses.declined + ping.responses.pending;

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar name={ping.sender.displayName} size={40} />
        <View style={styles.headerMid}>
          <Text style={styles.senderName}>{ping.sender.displayName}</Text>
          <Text style={styles.meta}>@{ping.sender.username}</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.timeAgo}>{timeAgo(ping.createdAt)}</Text>
          <Text style={[styles.expiry, isExpired && styles.expiredText]}>
            {isExpired ? 'Expired' : timeRemaining(ping.expiresAt)}
          </Text>
        </View>
      </View>

      {/* Badge */}
      <View style={styles.badgeRow}>
        {ping.type === 'hungry' ? (
          <Badge label="HUNGRY" variant="orange" icon="🍕" />
        ) : (
          <TouchableOpacity onPress={() => setExpanded((v) => !v)}>
            <Badge
              label={ping.placeName ?? 'Location'}
              variant="green"
              icon="📍"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Message */}
      {ping.message ? <Text style={styles.message}>{ping.message}</Text> : null}

      {/* Expanded location card */}
      {expanded && ping.type === 'going_to_eat' && (
        <View style={styles.locationCard}>
          <Ionicons name="location" size={16} color={colors.green} />
          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <Text style={styles.placeName}>{ping.placeName}</Text>
            <Text style={styles.coords}>
              {ping.latitude?.toFixed(4)}, {ping.longitude?.toFixed(4)}
            </Text>
          </View>
        </View>
      )}

      {/* Response counts */}
      <View style={styles.counts}>
        <Text style={styles.countText}>
          <Text style={{ color: colors.green }}>{ping.responses.joined} in</Text>
          {'  ·  '}
          <Text style={{ color: colors.red }}>{ping.responses.declined} out</Text>
          {'  ·  '}
          <Text style={{ color: colors.textDim }}>{ping.responses.pending} pending</Text>
        </Text>
      </View>

      {/* Action buttons */}
      {!isExpired && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              styles.joinBtn,
              ping.myResponse === 'joined' && styles.joinBtnActive,
            ]}
            onPress={() => onRespond(ping.id, ping.myResponse === 'joined' ? null : 'joined')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.actionText,
                { color: ping.myResponse === 'joined' ? '#fff' : colors.accent },
              ]}
            >
              {ping.myResponse === 'joined' ? "✓ I'm in!" : "I'm in! 🙌"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionBtn,
              styles.declineBtn,
              ping.myResponse === 'declined' && styles.declineBtnActive,
            ]}
            onPress={() =>
              onRespond(ping.id, ping.myResponse === 'declined' ? null : 'declined')
            }
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.actionText,
                {
                  color:
                    ping.myResponse === 'declined' ? colors.red : colors.textMuted,
                },
              ]}
            >
              {ping.myResponse === 'declined' ? '✗ Declined' : "Can't rn"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {isExpired && (
        <View style={styles.expiredBanner}>
          <Text style={styles.expiredBannerText}>This ping has expired</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius['2xl'],
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md },
  headerMid: { flex: 1, marginLeft: spacing.md },
  headerRight: { alignItems: 'flex-end' },
  senderName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  meta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  timeAgo: { fontSize: 12, color: colors.textMuted },
  expiry: { fontSize: 11, color: colors.green, marginTop: 2, fontWeight: '600' },
  expiredText: { color: colors.textDim },
  badgeRow: { marginBottom: spacing.sm },
  message: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.greenSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  placeName: { fontSize: 14, fontWeight: '600', color: colors.green },
  coords: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  counts: { marginBottom: spacing.md },
  countText: { fontSize: 12, fontWeight: '500' },
  actions: { flexDirection: 'row', gap: spacing.sm },
  actionBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  joinBtn: {
    backgroundColor: colors.accentSoft,
    borderWidth: 1.5,
    borderColor: colors.accent,
  },
  joinBtnActive: { backgroundColor: colors.accent },
  declineBtn: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  declineBtnActive: {
    backgroundColor: 'rgba(248,113,113,0.12)',
    borderColor: colors.red,
  },
  actionText: { fontSize: 14, fontWeight: '700' },
  expiredBanner: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(85,85,85,0.2)',
    borderRadius: radius.sm,
  },
  expiredBannerText: { fontSize: 13, color: colors.textDim, fontWeight: '600' },
});
