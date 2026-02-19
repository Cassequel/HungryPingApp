import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

type BadgeVariant = 'orange' | 'green' | 'yellow' | 'red' | 'blue';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: string;
}

const bgMap: Record<BadgeVariant, string> = {
  orange: colors.accentSoft,
  green: colors.greenSoft,
  yellow: colors.yellowSoft,
  red: 'rgba(248,113,113,0.12)',
  blue: 'rgba(96,165,250,0.12)',
};
const textMap: Record<BadgeVariant, string> = {
  orange: colors.accent,
  green: colors.green,
  yellow: colors.yellow,
  red: colors.red,
  blue: colors.blue,
};

export function Badge({ label, variant = 'orange', icon }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: bgMap[variant] }]}>
      {icon ? <Text style={[styles.icon]}>{icon}</Text> : null}
      <Text style={[styles.text, { color: textMap[variant] }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    gap: 4,
  },
  icon: { fontSize: 11 },
  text: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
});
