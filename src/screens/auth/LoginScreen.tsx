import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store/authStore';
import { AuthStackParamList } from '../../navigation/types';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'> };

export function LoginScreen({ navigation }: Props) {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);

  const handleLogin = async () => {
    setError('');
    if (!usernameOrEmail.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      await login(usernameOrEmail.trim(), password);
    } catch (e: any) {
      setError(e.message ?? 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient
        colors={[colors.background, '#1A0A00']}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logo}>
            <Text style={styles.logoEmoji}>🍕</Text>
            <Text style={styles.appName}>HungryPing</Text>
            <Text style={styles.tagline}>Ping your crew when hunger strikes</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Input
              label="Username or Email"
              value={usernameOrEmail}
              onChangeText={setUsernameOrEmail}
              placeholder="aiden or aiden@example.com"
              autoCapitalize="none"
              autoCorrect={false}
              icon="person-outline"
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secureTextEntry
              icon="lock-closed-outline"
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={loading}
              fullWidth
              size="lg"
              style={{ marginTop: spacing.sm }}
            />

            <View style={styles.hint}>
              <Text style={styles.hintText}>
                Demo: any username + any password works
              </Text>
            </View>
          </View>

          {/* Footer */}
          <TouchableOpacity
            style={styles.footer}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.footerText}>
              Don't have an account?{' '}
              <Text style={styles.footerLink}>Sign up</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: spacing['2xl'] },
  logo: { alignItems: 'center', marginBottom: spacing['3xl'] },
  logoEmoji: { fontSize: 64, marginBottom: spacing.md },
  appName: { fontSize: 36, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  tagline: { fontSize: 15, color: colors.textMuted, marginTop: spacing.sm, textAlign: 'center' },
  form: {
    backgroundColor: colors.card,
    borderRadius: radius['3xl'],
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
  },
  error: {
    fontSize: 13,
    color: colors.red,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  hint: {
    alignItems: 'center',
    marginTop: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.md,
  },
  hintText: { fontSize: 12, color: colors.accent, textAlign: 'center' },
  footer: { marginTop: spacing.xl, alignItems: 'center' },
  footerText: { fontSize: 14, color: colors.textMuted },
  footerLink: { color: colors.accent, fontWeight: '700' },
});
