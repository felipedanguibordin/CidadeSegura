/** Login: e-mail/senha ou Google (ambos mockados). */
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, View, type TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

import { Button, Input, Logo } from '@/components';
import { AuthLayout } from '@/components/AuthLayout';
import { DEMO_ACCOUNT } from '@/constants/config';
import { colors, font } from '@/constants/theme';
import { ServiceError } from '@/services';
import { useAuthStore } from '@/store/authStore';
import { isValidEmail } from '@/utils/id';

type TextInputRef = ComponentRef<typeof TextInput>;

export default function LoginScreen() {
  const login = useAuthStore((s) => s.login);
  const loginWithGoogle = useAuthStore((s) => s.loginWithGoogle);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState<'email' | 'google' | null>(null);
  const passwordRef = useRef<TextInputRef>(null);

  async function handleLogin() {
    const next: typeof errors = {};
    if (!isValidEmail(email)) next.email = 'Informe um e-mail válido.';
    if (password.length < 4) next.password = 'A senha deve ter pelo menos 4 caracteres.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading('email');
    try {
      await login(email, password);
      // Não precisa navegar: o Stack.Protected leva para as abas automaticamente.
    } catch (e) {
      setErrors({ form: e instanceof ServiceError ? e.message : 'Não foi possível entrar. Tente novamente.' });
      setLoading(null);
    }
  }

  async function handleGoogle() {
    setLoading('google');
    try {
      await loginWithGoogle();
    } catch {
      setErrors({ form: 'Falha no login com Google.' });
      setLoading(null);
    }
  }

  /** Preenche a conta de demonstração (útil na apresentação). */
  function fillDemo() {
    setEmail(DEMO_ACCOUNT.email);
    setPassword(DEMO_ACCOUNT.password);
    setErrors({});
  }

  return (
    <AuthLayout>
      <View style={styles.header}>
        <Logo size={70} variant="primary" />
        <Text style={styles.subtitle}>Faça login para continuar</Text>
      </View>

      <Input
        icon="mail"
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <Input
        ref={passwordRef}
        icon="lock-closed"
        placeholder="Senha"
        password
        autoComplete="password"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
        returnKeyType="go"
        onSubmitEditing={handleLogin}
      />

      {errors.form && <Text style={styles.formError}>{errors.form}</Text>}

      <Button title="Entrar" onPress={handleLogin} loading={loading === 'email'} disabled={!!loading} />

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>ou</Text>
        <View style={styles.divider} />
      </View>

      <Button
        title="Entrar com Google"
        variant="google"
        onPress={handleGoogle}
        loading={loading === 'google'}
        disabled={!!loading}
        leftIcon={<Ionicons name="logo-google" size={20} color="#EA4335" />}
      />

      <Text style={styles.footer}>
        Não tem uma conta?{' '}
        <Link href="/cadastro" style={styles.link}>
          Cadastre-se
        </Link>
      </Text>

      <Pressable onPress={fillDemo} style={styles.demo} accessibilityRole="button">
        <Ionicons name="flash-outline" size={14} color={colors.textSecondary} />
        <Text style={styles.demoText}>
          Usar conta demo ({DEMO_ACCOUNT.email} / {DEMO_ACCOUNT.password})
        </Text>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', marginBottom: 18 },
  subtitle: { marginTop: 12, fontSize: font.size.lg, color: colors.text },
  formError: { color: colors.danger, textAlign: 'center', fontSize: font.size.sm },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 4 },
  divider: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { color: colors.textSecondary, fontSize: font.size.sm },
  footer: { textAlign: 'center', marginTop: 8, color: colors.text, fontSize: font.size.sm },
  link: { color: colors.primary, fontWeight: font.weight.bold },
  demo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 6, padding: 6 },
  demoText: { color: colors.textSecondary, fontSize: font.size.xs },
});
