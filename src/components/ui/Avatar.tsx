import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../theme/colors';

interface AvatarProps {
  name: string;
  size?: number;
  online?: boolean;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Deterministic color from name
function getColor(name: string): [string, string] {
  const palettes: [string, string][] = [
    ['#FF6B35', '#FF8C42'],
    ['#34D399', '#6EE7B7'],
    ['#60A5FA', '#93C5FD'],
    ['#A78BFA', '#C4B5FD'],
    ['#FBBF24', '#FCD34D'],
    ['#F87171', '#FCA5A5'],
  ];
  const idx = name.charCodeAt(0) % palettes.length;
  return palettes[idx];
}

export function Avatar({ name, size = 40, online }: AvatarProps) {
  const initials = getInitials(name);
  const [c1, c2] = getColor(name);
  const dotSize = Math.max(10, size * 0.28);

  return (
    <View style={{ width: size, height: size }}>
      <LinearGradient
        colors={[c1, c2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}
      >
        <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
      </LinearGradient>
      {online !== undefined && (
        <View
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              bottom: 0,
              right: 0,
              backgroundColor: online ? colors.green : colors.textDim,
              borderWidth: 2,
              borderColor: colors.card,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#fff', fontWeight: '800' },
  dot: { position: 'absolute' },
});
