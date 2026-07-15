import { describe, it, expect } from 'vitest';
import { buildWhatsAppUrl } from './whatsapp';

describe('buildWhatsAppUrl', () => {
  it('normalizes an 11-digit Brazilian number by prefixing country code 55', () => {
    const url = buildWhatsAppUrl('(19) 99393-0660', 'Olá');
    expect(url).toBe('https://wa.me/5519993930660?text=Ol%C3%A1');
  });

  it('leaves an already-international number untouched', () => {
    const url = buildWhatsAppUrl('5519993930660', 'Oi');
    expect(url).toBe('https://wa.me/5519993930660?text=Oi');
  });
});
