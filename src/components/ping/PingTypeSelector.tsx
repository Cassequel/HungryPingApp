import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';
import { PingType } from '../../types/models';

interface PingTypeSelectorProps {
  value: PingType;
  onChange: (type: PingType) => void;
}

export function PingTypeSelector({ value, onChange }: PingTypeSelectorProps) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={[styles.card, value === 'hungry' && styles.cardActiveOrange]}
        onPress={() => onChange('hungry')}
        activeOpacity={0.8}
      >
        <Text style={styles.emoji}>🍕</Text>
        <Text style={[styles.title, value === 'hungry' && { color: colors.accent }]}>
          I'm Hungry
        </Text>
        <Text style={styles.sub}>Ask who wants to eat</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, value === 'going_to_eat' && styles.cardActiveGreen]}
        onPress={() => onChange('going_to_eat')}
        activeOpacity={0.8}
      >
        <Text style={styles.emoji}>📍</Text>
        <Text style={[styles.title, value === 'going_to_eat' && { color: colors.green }]}>
          Going to Eat
        </Text>
        <Text style={styles.sub}>Invite to a spot</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius['2xl'],
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  cardActiveOrange: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  cardActiveGreen: {
    borderColor: colors.green,
    backgroundColor: colors.greenSoft,
  },
  emoji: { fontSize: 28, marginBottom: spacing.sm },
  title: { fontSize: 14, fontWeight: '800', color: colors.textPrimary, marginBottom: 4 },
  sub: { fontSize: 11, color: colors.textMuted, textAlign: 'center' },
});
