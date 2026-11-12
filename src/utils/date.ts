/** Utilitários de data em pt-BR (sem dependências externas). */

const pad = (n: number) => String(n).padStart(2, '0');

/** "10/11/2026" */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/** "10/11/2026 - 14:30" (formato da timeline do design) */
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return `${formatDate(iso)} - ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Tempo relativo curto: "Agora", "Há 5 min", "Há 1h", "Há 2 dias". */
export function timeAgo(iso: string, now: Date = new Date()): string {
  const diffMin = Math.max(0, Math.floor((now.getTime() - new Date(iso).getTime()) / 60000));
  if (diffMin < 1) return 'Agora';
  if (diffMin < 60) return `Há ${diffMin} min`;
  const hours = Math.floor(diffMin / 60);
  if (hours < 24) return `Há ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return days === 1 ? 'Há 1 dia' : `Há ${days} dias`;
  const months = Math.floor(days / 30);
  return months === 1 ? 'Há 1 mês' : `Há ${months} meses`;
}

/** Data ISO deslocada a partir de agora (usado para gerar dados mockados realistas). */
export function isoAgo({ days = 0, hours = 0, minutes = 0 }: { days?: number; hours?: number; minutes?: number }): string {
  const ms = ((days * 24 + hours) * 60 + minutes) * 60000;
  return new Date(Date.now() - ms).toISOString();
}
