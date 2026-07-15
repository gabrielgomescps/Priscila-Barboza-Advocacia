export function buildContactMessage(advogadaNome, { nome, email, zap, area, msg }) {
  return `Olá, ${advogadaNome}! Vim pelo site.\n\nNome: ${nome}\nE-mail: ${email || '—'}\nWhatsApp: ${zap}\nÁrea: ${area}\n\n${msg}`;
}
