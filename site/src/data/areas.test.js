import { describe, it, expect } from 'vitest';
import { getArea, areaOrder } from './areas';

describe('getArea', () => {
  it('returns the area content for a known slug', () => {
    const area = getArea('civel');
    expect(area.nome).toBe('Direito Cível');
    expect(area.direitos.length).toBeGreaterThan(0);
    expect(area.faq.length).toBeGreaterThan(0);
  });

  it('returns null for an unknown slug', () => {
    expect(getArea('inexistente')).toBeNull();
  });

  it('returns null for a slug that collides with a prototype property name', () => {
    expect(getArea('constructor')).toBeNull();
    expect(getArea('toString')).toBeNull();
    expect(getArea('hasOwnProperty')).toBeNull();
  });

  it('exposes the three areas in display order', () => {
    expect(areaOrder).toEqual(['trabalhista', 'civel', 'previdenciario']);
  });
});
