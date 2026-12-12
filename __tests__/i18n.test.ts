import { EN } from '@/i18n/en';
import { setLanguage, t, tChunk, tp } from '@/i18n';

describe('traductions', () => {
  afterEach(() => setLanguage('fr'));

  it('garde le français par défaut et traduit en anglais', () => {
    setLanguage('fr');
    expect(t('Session terminée')).toBe('Session terminée');
    setLanguage('en');
    expect(t('Session terminée')).toBe('Session complete');
  });

  it('remplace les valeurs et choisit le pluriel', () => {
    setLanguage('en');
    expect(tp(3, '{0} carte à revoir', '{0} cartes à revoir')).toBe('3 cards to review');
    expect(tp(1, '{0} carte à revoir', '{0} cartes à revoir')).toBe('1 card to review');
  });

  it('garde les espaces autour d’un morceau de texte', () => {
    setLanguage('en');
    expect(tChunk(' cartes aujourd’hui')).toBe(' cards today');
  });

  it('laisse en français un texte sans traduction plutôt que de casser', () => {
    setLanguage('en');
    expect(t('Un texte de cours inconnu')).toBe('Un texte de cours inconnu');
  });

  it('chaque traduction garde les mêmes valeurs à remplacer', () => {
    const slots = (text: string) => (text.match(/\{\d+\}/g) ?? []).sort().join(',');
    const broken = Object.entries(EN).filter(([fr, en]) => {
      // L'anglais peut se passer d'un suffixe de pluriel français ({1}, {2}).
      const fromFr = new Set(fr.match(/\{\d+\}/g) ?? []);
      return (en.match(/\{\d+\}/g) ?? []).some((slot) => !fromFr.has(slot)) || (slots(fr) && !slots(en));
    });
    expect(broken).toEqual([]);
  });
});
