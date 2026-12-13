export function maintenant(): string {
  return new Date().toISOString();
}

export function formatFr(iso: string): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const heure = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return `${date} · ${heure.replace(':', 'h')}`;
}

export function nouvelleId(prefixe: string): string {
  return `${prefixe}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}
