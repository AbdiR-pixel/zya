import { ASCII_CHARSET, ASCII_MAX_CELLS, scramble } from '@/lib/ascii-reveal';

describe('scramble', () => {
  it('ne montre que des symboles à 0, sauf les espaces', () => {
    const output = scramble('Lecture du PDF', 0, 3);
    expect(output).toHaveLength('Lecture du PDF'.length);
    expect(output.charAt(7)).toBe(' ');
    expect(output.charAt(10)).toBe(' ');
    for (const char of output.replace(/ /g, '')) {
      expect(ASCII_CHARSET).toContain(char);
    }
  });

  it('rend le texte exact à 1', () => {
    expect(scramble('Lecture du PDF', 1, 3)).toBe('Lecture du PDF');
  });

  it('résout de gauche à droite', () => {
    expect(scramble('abcdefghij', 0.5, 3).slice(0, 5)).toBe('abcde');
  });

  it('est déterministe pour une même graine', () => {
    expect(scramble('Révision', 0.25, 7)).toBe(scramble('Révision', 0.25, 7));
  });

  it('change de symboles quand la graine change', () => {
    const outputs = new Set([1, 2, 3, 4, 5, 6, 7, 8].map((seed) => scramble('abcdefghij', 0, seed)));
    expect(outputs.size).toBeGreaterThan(1);
  });

  it('rend directement un texte trop long', () => {
    const long = 'a'.repeat(ASCII_MAX_CELLS + 1);
    expect(scramble(long, 0, 1)).toBe(long);
  });
});
