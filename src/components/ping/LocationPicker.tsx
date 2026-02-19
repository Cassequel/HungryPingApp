import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

const QUICK_PICKS = [
  { name: 'Chick-fil-A', lat: 40.2338, lng: -111.6585 },
  { name: 'Chipotle', lat: 40.2342, lng: -111.6590 },
  { name: 'Panda Express', lat: 40.2330, lng: -111.6578 },
  { name: 'Subway', lat: 40.2341, lng: -111.6600 },
  { name: 'Raising Cane\'s', lat: 40.2325, lng: -111.6570 },
  { name: 'In-N-Out', lat: 40.2350, lng: -111.6610 },
];

interface LocationPickerProps {
  placeName: string | null;
  onSelect: (name: string, lat: number, lng: number) => void;
}

export function LocationPicker({ placeName, onSelect }: LocationPickerProps) {
  const [query, setQuery] = useState('');

  const filtered = query.length >= 1
    ? QUICK_PICKS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    : QUICK_PICKS;

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <Ionicons name="location-outline" size={16} color={colors.accent} style={styles.icon} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search restaurants..."
          placeholderTextColor={colors.textDim}
          style={styles.input}
          selectionColor={colors.accent}
        />
        {(query || placeName) && (
          <TouchableOpacity onPress={() => { setQuery(''); onSelect('', 0, 0); }}>
            <Ionicons name="close-circle" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {placeName && !query && (
        <View style={styles.selectedBanner}>
          <Ionicons name="checkmark-circle" size={14} color={colors.green} />
          <Text style={styles.selectedText}>{placeName}</Text>
        </View>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {filtered.map((p) => (
          <TouchableOpacity
            key={p.name}
            style={[styles.chip, placeName === p.name && styles.chipActive]}
            onPress={() => { onSelect(p.name, p.lat, p.lng); setQuery(''); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.chipText, placeName === p.name && styles.chipTextActive]}>
              📍 {p.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    height: 48,
    marginBottom: spacing.sm,
  },
  icon: { marginRight: spacing.sm },
  input: { flex: 1, color: colors.textPrimary, fontSize: 15 },
  selectedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.greenSoft,
    borderRadius: radius.md,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  selectedText: { fontSize: 13, fontWeight: '600', color: colors.green },
  chips: { flexGrow: 0, marginBottom: spacing.sm },
  chip: {
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { borderColor: colors.green, backgroundColor: colors.greenSoft },
  chipText: { fontSize: 13, color: colors.textMuted, fontWeight: '500' },
  chipTextActive: { color: colors.green, fontWeight: '700' },
});
