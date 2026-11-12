/**
 * Rota inicial "/": decide para onde ir.
 * Logado → Home (/inicio); deslogado → tela de abertura (/boas-vindas).
 */
import { Redirect } from 'expo-router';

import { useAuthStore } from '@/store/authStore';

export default function Index() {
  const loggedIn = useAuthStore((s) => !!s.user);
  return <Redirect href={loggedIn ? '/inicio' : '/boas-vindas'} />;
}
