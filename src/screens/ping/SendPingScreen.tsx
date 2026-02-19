import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { PingTypeSelector } from '../../components/ping/PingTypeSelector';
import { LocationPicker } from '../../components/ping/LocationPicker';
import { RecipientPicker } from '../../components/ping/RecipientPicker';
import { Button } from '../../components/ui/Button';
import { usePingStore } from '../../store/pingStore';
import { useFriendStore } from '../../store/friendStore';
import { useAuthStore } from '../../store/authStore';
import { MainTabParamList } from '../../navigation/types';
import { PingType } from '../../types/models';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

type Props = { navigation: BottomTabNavigationProp<MainTabParamList, 'Ping'> };

export function SendPingScreen({ navigation }: Props) {
  const [pingType, setPingType] = useState<PingType>('hungry');
  const [message, setMessage] = useState('');
  const [placeName, setPlaceName] = useState<string | null>(null);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const { friends } = useFriendStore();
  const { sendPing } = usePingStore();
  const user = useAuthStore((s) => s.user);

  const handleToggle = useCallback((userId: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) next.delete(userId);
      else next.add(userId);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback((all: boolean) => {
    setSelectedIds(all ? new Set(friends.map((f) => f.user.id)) : new Set());
  }, [friends]);

  const handleLocationSelect = useCallback((name: string, lat: number, lng: number) => {
    setPlaceName(name || null);
    setLatitude(lat || null);
    setLongitude(lng || null);
  }, []);

  const handleSend = async () => {
    if (selectedIds.size === 0) {
      Alert.alert('No recipients', 'Select at least one friend to ping.');
      return;
    }
    if (pingType === 'going_to_eat' && !placeName) {
      Alert.alert('Location required', 'Pick a restaurant for "Going to Eat" pings.');
      return;
    }

    setLoading(true);
    try {
      await sendPing(
        {
          type: pingType,
          message: message.trim() || undefined,
          placeName: placeName ?? undefined,
          latitude: latitude ?? undefined,
          longitude: longitude ?? undefined,
          recipientIds: Array.from(selectedIds),
        },
        {
          id: user?.id ?? 'user-1',
          username: user?.username ?? 'you',
          displayName: user?.displayName ?? 'You',
        }
      );
      Alert.alert('Ping sent! 🔔', `Pinged ${selectedIds.size} friend${selectedIds.size > 1 ? 's' : ''}!`, [
        { text: 'OK', onPress: () => { resetForm(); navigation.navigate('Feed'); } },
      ]);
    } catch {
      Alert.alert('Error', 'Failed to send ping. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setPingType('hungry');
    setMessage('');
    setPlaceName(null);
    setLatitude(null);
    setLongitude(null);
    setSelectedIds(new Set());
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Send Ping</Text>
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Type Selector */}
          <Text style={styles.sectionLabel}>PING TYPE</Text>
          <PingTypeSelector value={pingType} onChange={setPingType} />

          {/* Location (only for going_to_eat) */}
          {pingType === 'going_to_eat' && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>LOCATION</Text>
              <LocationPicker placeName={placeName} onSelect={handleLocationSelect} />
            </View>
          )}

          {/* Message */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>MESSAGE (optional)</Text>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Grabbing food, who's in?"
              placeholderTextColor={colors.textDim}
              style={styles.messageInput}
              multiline
              maxLength={200}
              selectionColor={colors.accent}
            />
            <Text style={styles.charCount}>{message.length}/200</Text>
          </View>

          {/* Recipients */}
          <View style={styles.section}>
            {friends.length === 0 ? (
              <View style={styles.noFriends}>
                <Text style={styles.noFriendsText}>
                  Add some friends first to send a ping!
                </Text>
              </View>
            ) : (
              <RecipientPicker
                friends={friends}
                selected={selectedIds}
                onToggle={handleToggle}
                onSelectAll={handleSelectAll}
              />
            )}
          </View>

          <View style={{ height: spacing['3xl'] }} />
        </ScrollView>

        {/* Send button */}
        <View style={styles.footer}>
          <Button
            title={`Send Ping 🔔${selectedIds.size > 0 ? ` to ${selectedIds.size}` : ''}`}
            onPress={handleSend}
            loading={loading}
            fullWidth
            size="lg"
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  content: { padding: spacing.lg, paddingBottom: 0 },
  section: { marginTop: spacing.xl },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  messageInput: {
    backgroundColor: colors.inputBackground,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    color: colors.textPrimary,
    fontSize: 15,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: { fontSize: 11, color: colors.textDim, textAlign: 'right', marginTop: 4 },
  noFriends: {
    alignItems: 'center',
    padding: spacing['2xl'],
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  noFriendsText: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
  footer: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
