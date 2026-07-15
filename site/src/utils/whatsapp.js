export function buildWhatsAppUrl(whatsapp, message) {
  const digits = String(whatsapp).replace(/\D/g, '');
  const number = digits.length <= 11 ? `55${digits}` : digits;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
