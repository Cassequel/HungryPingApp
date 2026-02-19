import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

type Variant = 'primary' | 'outline' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const padV: Record<Size, number> = { sm: spacing.sm, md: spacing.md, lg: spacing.lg };
const padH: Record<Size, number> = { sm: spacing.lg, md: spacing.xl, lg: spacing['2xl'] };
const fs: Record<Size, number> = { sm: 13, md: 15, lg: 16 };

const variantBorder: Partial<Record<Variant, string>> = {
  outline: colors.accent,
  danger: colors.red,
};
const variantBg: Partial<Record<Variant, string>> = {
  ghost: colors.accentSoft,
};
const variantText: Partial<Record<Variant, string>> = {
  outline: colors.accent,
  ghost: colors.accent,
  danger: colors.red,
};

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  style,
  disabled,
  ...props
}: ButtonProps) {
  const pV = padV[size];
  const pH = padH[size];
  const fontSize = fs[size];
  const isDisabled = disabled || loading;

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        {...props}
        disabled={isDisabled}
        style={[fullWidth && styles.fullWidth, style]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#FF8C42', colors.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.inner,
            { paddingVertical: pV, paddingHorizontal: pH },
            isDisabled && styles.disabled,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={[styles.primaryText, { fontSize }]}>{title}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'success') {
    return (
      <TouchableOpacity
        {...props}
        disabled={isDisabled}
        style={[fullWidth && styles.fullWidth, style]}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#6EE7B7', colors.green]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.inner,
            { paddingVertical: pV, paddingHorizontal: pH },
            isDisabled && styles.disabled,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={[styles.primaryText, { fontSize }]}>{title}</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const borderColor = variantBorder[variant];
  const bgColor = variantBg[variant];
  const textColor = variantText[variant] ?? colors.textPrimary;

  return (
    <TouchableOpacity
      {...props}
      disabled={isDisabled}
      style={[
        styles.inner,
        { paddingVertical: pV, paddingHorizontal: pH },
        borderColor ? { borderWidth: 1.5, borderColor } : null,
        bgColor ? { backgroundColor: bgColor } : null,
        isDisabled && styles.disabled,
        fullWidth && styles.fullWidth,
        style,
      ]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Text style={[styles.text, { fontSize, color: textColor }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  inner: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: { width: '100%' },
  primaryText: { color: '#fff', fontWeight: '700', letterSpacing: 0.3 },
  text: { fontWeight: '700', letterSpacing: 0.3 },
  disabled: { opacity: 0.5 },
});
