import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Avatar } from '../../components/ui/Avatar';
import { useAuthStore } from '../../store/authStore';
import { usePingStore } from '../../store/pingStore';
import { useFriendStore } from '../../store/friendStore';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

interface SettingRow {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  sub: string;
  color?: string;
}

const SETTINGS: SettingRow[] = [
  { icon: 'notifications-outline', label: 'Notifications', sub: 'Push, sound, vibration' },
  { icon: 'color-palette-outline', label: 'Appearance', sub: 'Dark mode, theme' },
  { icon: 'lock-closed-outline', label: 'Privacy', sub: 'Who can ping me' },
  { icon: 'location-outline', label: 'Location', sub: 'Share location with pings' },
  { icon: 'help-circle-outline', label: 'Help & Support', sub: 'FAQ, contact us' },
];

export function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const sentPings = usePingStore((s) => s.sentPings);
  const friends = useFriendStore((s) => s.friends);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          setLoggingOut(true);
          await logout();
        },
      },
    ]);
  };

  if (!user) return null;

  const totalPingsSent = (user.stats.pingsSent ?? 0) + sentPings.length;
  const totalFriends = (user.stats.friendCount ?? 0) + friends.length - 3; // adjust for mock initial friends
  const displayFriends = Math.max(friends.length, user.stats.friendCount);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <LinearGradient
          colors={[colors.card, '#1F1F1F']}
          style={styles.profileCard}
        >
          <Avatar name={user.displayName} size={72} />
          <Text style={styles.displayName}>{user.displayName}</Text>
          <Text style={styles.username}>@{user.username}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{totalPingsSent}</Text>
              <Text style={styles.statLabel}>Pings Sent</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{displayFriends}</Text>
              <Text style={styles.statLabel}>Friends</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{user.stats.daysSinceJoined}</Text>
              <Text style={styles.statLabel}>Days Active</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Settings */}
        <View style={styles.settingsCard}>
          {SETTINGS.map((s, i) => (
            <TouchableOpacity
              key={s.label}
              style={[styles.settingRow, i < SETTINGS.length - 1 && styles.settingRowBorder]}
              activeOpacity={0.6}
              onPress={() => Alert.alert(s.label, 'Settings screens coming in v2! 🚀')}
            >
              <View style={styles.settingIcon}>
                <Ionicons name={s.icon} size={20} color={colors.accent} />
              </View>
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>{s.label}</Text>
                <Text style={styles.settingSub}>{s.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textDim} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={handleLogout}
          disabled={loggingOut}
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.red} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>HungryPing v1.0.0 · Made with 🍕</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  content: { padding: spacing.lg, paddingBottom: spacing['3xl'] },
  profileCard: {
    borderRadius: radius['3xl'],
    padding: spacing['2xl'],
    alignItems: 'center',
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  displayName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  username: { fontSize: 14, color: colors.textMuted, marginTop: 4 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
    width: '100%',
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '800', color: colors.accent },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2, fontWeight: '600' },
  statDivider: { width: 1, height: 32, backgroundColor: colors.border },
  settingsCard: {
    backgroundColor: colors.card,
    borderRadius: radius['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  settingRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingText: { flex: 1 },
  settingLabel: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  settingSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.red,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.xl,
  },
  signOutText: { fontSize: 15, fontWeight: '700', color: colors.red },
  version: { textAlign: 'center', fontSize: 12, color: colors.textDim },
});
