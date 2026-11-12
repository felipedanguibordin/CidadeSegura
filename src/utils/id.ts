/** Gera um id único simples (suficiente para dados locais). */
export function createId(prefix = ''): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

/** Primeiro nome para a saudação da Home ("Gustavo Pasqualin" → "Gustavo"). */
export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

/** Validação simples de e-mail para os formulários. */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
