/** Cadastro de nova conta (mockado no AsyncStorage). */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

import { Button, Input, Logo, ScreenHeader } from '@/components';
import { AuthLayout } from '@/components/AuthLayout';
import { colors, font } from '@/constants/theme';
import { ServiceError } from '@/services';
import { useAuthStore } from '@/store/authStore';
import { isValidEmail } from '@/utils/id';

type Field = 'name' | 'email' | 'password' | 'confirm' | 'form';

export default function SignUpScreen() {
  const register = useAuthStore((s) => s.register);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit() {
    const next: typeof errors = {};
    if (form.name.trim().length < 3) next.name = 'Informe seu nome completo.';
    if (!isValidEmail(form.email)) next.email = 'Informe um e-mail válido.';
    if (form.password.length < 6) next.password = 'A senha deve ter pelo menos 6 caracteres.';
    if (form.confirm !== form.password) next.confirm = 'As senhas não conferem.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
    } catch (e) {
      setErrors({ form: e instanceof ServiceError ? e.message : 'Não foi possível criar a conta.' });
      setLoading(false);
    }
  }

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Criar conta" />
      <AuthLayout edges={['bottom']}>
        <View style={styles.header}>
          <Logo size={52} showName={false} />
          <Text style={styles.title}>Junte-se ao CidadeSegura</Text>
          <Text style={styles.subtitle}>Ajude a deixar sua cidade melhor e mais segura.</Text>
        </View>

        <Input icon="person" placeholder="Nome completo" value={form.name} onChangeText={set('name')} error={errors.name} autoComplete="name" />
        <Input
          icon="mail"
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={form.email}
          onChangeText={set('email')}
          error={errors.email}
        />
        <Input icon="lock-closed" placeholder="Senha" password value={form.password} onChangeText={set('password')} error={errors.password} />
        <Input
          icon="lock-closed"
          placeholder="Confirmar senha"
          password
          value={form.confirm}
          onChangeText={set('confirm')}
          error={errors.confirm}
          onSubmitEditing={handleSubmit}
        />

        {errors.form && <Text style={styles.formError}>{errors.form}</Text>}

        <Button title="Criar conta" onPress={handleSubmit} loading={loading} />

        <Text style={styles.footer}>
          Já tem uma conta?{' '}
          <Link href="/login" style={styles.link}>
            Entrar
          </Link>
        </Text>
      </AuthLayout>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  header: { alignItems: 'center', marginBottom: 10 },
  title: { marginTop: 8, fontSize: font.size.xl, fontWeight: font.weight.bold, color: colors.text },
  subtitle: { marginTop: 4, fontSize: font.size.sm, color: colors.textSecondary, textAlign: 'center' },
  formError: { color: colors.danger, textAlign: 'center', fontSize: font.size.sm },
  footer: { textAlign: 'center', marginTop: 8, color: colors.text, fontSize: font.size.sm },
  link: { color: colors.primary, fontWeight: font.weight.bold },
});
