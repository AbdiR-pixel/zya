import { needsParens, parseRich } from '@/features/content/rich';

const nodes = (text: string) => parseRich(text);

describe('needsParens', () => {
  it('garde les parenthèses autour d’une somme', () => {
    expect(needsParens(nodes('a + b'))).toBe(true);
    expect(needsParens(nodes('a + b'), true)).toBe(true);
  });

  it('ne double pas les parenthèses d’un numérateur déjà entre parenthèses', () => {
    expect(needsParens(nodes('2(P<sub>1</sub> − P<sub>2</sub>)'), true)).toBe(false);
    expect(needsParens(nodes('2(P<sub>1</sub> − P<sub>2</sub>)'))).toBe(true);
  });

  it('laisse un terme seul sans parenthèses', () => {
    expect(needsParens(nodes('2F'), true)).toBe(false);
  });
});
