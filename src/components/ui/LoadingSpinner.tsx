import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export function LoadingSpinner({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <View style={[styles.container, fullScreen && styles.full]}>
      <ActivityIndicator color={colors.accent} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  full: { flex: 1, backgroundColor: colors.background },
});
