import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui/Avatar';
import { Friend } from '../../types/models';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

interface RecipientPickerProps {
  friends: Friend[];
  selected: Set<string>;
  onToggle: (userId: string) => void;
  onSelectAll: (all: boolean) => void;
}

export function RecipientPicker({ friends, selected, onToggle, onSelectAll }: RecipientPickerProps) {
  const [search, setSearch] = useState('');

  const filtered = search
    ? friends.filter(
        (f) =>
          f.user.displayName.toLowerCase().includes(search.toLowerCase()) ||
          f.user.username.toLowerCase().includes(search.toLowerCase())
      )
    : friends;

  const allSelected = friends.length > 0 && friends.every((f) => selected.has(f.user.id));

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          SEND TO ({selected.size} selected)
        </Text>
        <TouchableOpacity onPress={() => onSelectAll(!allSelected)}>
          <Text style={styles.selectAll}>{allSelected ? 'Deselect All' : 'All Friends'}</Text>
        </TouchableOpacity>
      </View>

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
      </View>

      {filtered.map((f) => {
        const isSelected = selected.has(f.user.id);
        return (
          <TouchableOpacity
            key={f.friendshipId}
            style={[styles.row, isSelected && styles.rowSelected]}
            onPress={() => onToggle(f.user.id)}
            activeOpacity={0.7}
          >
            <Avatar name={f.user.displayName} size={36} online={f.user.isOnline} />
            <View style={styles.nameCol}>
              <Text style={styles.name}>{f.user.displayName}</Text>
              <Text style={styles.username}>@{f.user.username}</Text>
            </View>
            <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
              {isSelected && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>
          </TouchableOpacity>
        );
      })}

      {filtered.length === 0 && (
        <Text style={styles.empty}>No friends match "{search}"</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: colors.textMuted,
  },
  selectAll: { fontSize: 13, fontWeight: '600', color: colors.accent },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 42,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xl,
    marginBottom: 4,
  },
  rowSelected: { backgroundColor: colors.accentSoft },
  nameCol: { flex: 1, marginLeft: spacing.md },
  name: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  username: { fontSize: 12, color: colors.textMuted },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  empty: { textAlign: 'center', color: colors.textMuted, paddingVertical: spacing.xl, fontSize: 14 },
});
