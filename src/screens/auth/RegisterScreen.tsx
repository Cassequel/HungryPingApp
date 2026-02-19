import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuthStore } from '../../store/authStore';
import { AuthStackParamList } from '../../navigation/types';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'> };

interface Errors {
  displayName?: string;
  username?: string;
  email?: string;
  password?: string;
  general?: string;
}

function validate(displayName: string, username: string, email: string, password: string): Errors {
  const err: Errors = {};
  if (!displayName.trim() || displayName.length > 50) err.displayName = 'Required, max 50 chars.';
  if (!/^[a-z0-9_]{3,30}$/.test(username))
    err.username = '3-30 chars, lowercase letters, numbers, underscores only.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = 'Enter a valid email.';
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password))
    err.password = 'Min 8 chars, 1 uppercase, 1 number.';
  return err;
}

export function RegisterScreen({ navigation }: Props) {
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);

  const handleRegister = async () => {
    const errs = validate(displayName, username, email, password);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await register({ displayName, username, email, password });
    } catch (e: any) {
      setErrors({ general: e.message ?? 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <LinearGradient colors={[colors.background, '#001A0A']} style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logo}>
            <Text style={styles.logoEmoji}>✨</Text>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.sub}>Join the hunger network</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Display Name"
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Aiden"
              error={errors.displayName}
              icon="person-outline"
            />
            <Input
              label="Username"
              value={username}
              onChangeText={(t) => setUsername(t.toLowerCase())}
              placeholder="aiden_hunger"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.username}
              icon="at-outline"
            />
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="aiden@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
              icon="mail-outline"
            />
            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              secureTextEntry
              error={errors.password}
              icon="lock-closed-outline"
            />

            {errors.general ? (
              <Text style={styles.error}>{errors.general}</Text>
            ) : null}

            <Button
              title="Create Account"
              onPress={handleRegister}
              loading={loading}
              fullWidth
              size="lg"
              variant="success"
              style={{ marginTop: spacing.sm }}
            />
          </View>

          <TouchableOpacity
            style={styles.footer}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.footerText}>
              Already have an account?{' '}
              <Text style={styles.footerLink}>Sign in</Text>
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
  logoEmoji: { fontSize: 56, marginBottom: spacing.md },
  title: { fontSize: 32, fontWeight: '800', color: colors.textPrimary },
  sub: { fontSize: 15, color: colors.textMuted, marginTop: spacing.sm },
  form: {
    backgroundColor: colors.card,
    borderRadius: radius['3xl'],
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
  },
  error: { fontSize: 13, color: colors.red, marginBottom: spacing.md, textAlign: 'center' },
  footer: { marginTop: spacing.xl, alignItems: 'center' },
  footerText: { fontSize: 14, color: colors.textMuted },
  footerLink: { color: colors.green, fontWeight: '700' },
});
