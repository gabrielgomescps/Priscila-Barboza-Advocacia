import { describe, it, expect } from 'vitest';
import { buildContactMessage } from './contactMessage';

describe('buildContactMessage', () => {
  it('formats all fields including a provided email', () => {
    const msg = buildContactMessage('Dra. Priscila Barboza', {
      nome: 'João',
      email: 'joao@email.com',
      zap: '(19) 90000-0000',
      area: 'Trabalhista',
      msg: 'Fui demitido sem receber as verbas.',
    });
    expect(msg).toBe(
      'Olá, Dra. Priscila Barboza! Vim pelo site.\n\nNome: João\nE-mail: joao@email.com\nWhatsApp: (19) 90000-0000\nÁrea: Trabalhista\n\nFui demitido sem receber as verbas.'
    );
  });

  it('falls back to an em-dash when email is empty', () => {
    const msg = buildContactMessage('Dra. Priscila Barboza', {
      nome: 'Ana',
      email: '',
      zap: '(19) 91111-1111',
      area: 'Cível',
      msg: 'Comprei um produto com defeito.',
    });
    expect(msg).toContain('E-mail: —');
  });
});
