import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { FriendListItem } from '../../components/friends/FriendListItem';
import { PendingRequestItem } from '../../components/friends/PendingRequestItem';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useFriendStore } from '../../store/friendStore';
import { FriendsStackParamList, MainTabParamList } from '../../navigation/types';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

type Props = {
  navigation: CompositeNavigationProp<
    NativeStackNavigationProp<FriendsStackParamList, 'FriendsList'>,
    BottomTabNavigationProp<MainTabParamList>
  >;
};

export function FriendsScreen({ navigation }: Props) {
  const { friends, pendingRequests, isLoading, fetchFriends, acceptRequest, rejectRequest } =
    useFriendStore();
  const [search, setSearch] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => { fetchFriends(); }, []);

  const filtered = search
    ? friends.filter(
        (f) =>
          f.user.displayName.toLowerCase().includes(search.toLowerCase()) ||
          f.user.username.toLowerCase().includes(search.toLowerCase())
      )
    : friends;

  const handleAccept = async (id: string) => {
    setActionLoading(id);
    await acceptRequest(id);
    setActionLoading(null);
  };

  const handleReject = async (id: string) => {
    setActionLoading(id);
    await rejectRequest(id);
    setActionLoading(null);
  };

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Friends</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddFriend')}
          activeOpacity={0.7}
        >
          <Ionicons name="person-add-outline" size={15} color={colors.accent} />
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={15} color={colors.textMuted} style={{ marginRight: 8 }} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search friends..."
            placeholderTextColor={colors.textDim}
            style={styles.searchInput}
            selectionColor={colors.accent}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Pending Requests */}
        {pendingRequests.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, { color: colors.yellow }]}>
              PENDING REQUESTS ({pendingRequests.length})
            </Text>
            {pendingRequests.map((req) => (
              <PendingRequestItem
                key={req.friendshipId}
                request={req}
                loading={actionLoading === req.friendshipId}
                onAccept={() => handleAccept(req.friendshipId)}
                onReject={() => handleReject(req.friendshipId)}
              />
            ))}
          </View>
        )}

        {/* Friends List */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            YOUR FRIENDS ({filtered.length})
          </Text>
          {filtered.map((f) => (
            <FriendListItem
              key={f.friendshipId}
              friend={f}
              onPing={() => navigation.navigate('Ping')}
            />
          ))}
          {filtered.length === 0 && friends.length > 0 && (
            <Text style={styles.empty}>No friends match "{search}"</Text>
          )}
          {friends.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>👥</Text>
              <Text style={styles.emptyTitle}>No friends yet</Text>
              <Text style={styles.emptySub}>Tap "+ Add" to find people to ping!</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accentSoft,
    paddingVertical: 8,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  addBtnText: { fontSize: 13, fontWeight: '700', color: colors.accent },
  content: { padding: spacing.lg },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  section: { marginBottom: spacing.xl },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  empty: { textAlign: 'center', color: colors.textMuted, paddingVertical: spacing.xl, fontSize: 14 },
  emptyState: { alignItems: 'center', paddingVertical: spacing['3xl'] },
  emptyEmoji: { fontSize: 48, marginBottom: spacing.md },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.textPrimary, marginBottom: spacing.sm },
  emptySub: { fontSize: 14, color: colors.textMuted },
});
