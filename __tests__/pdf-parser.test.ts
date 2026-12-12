import pako from 'pako';
import { base64ToBytes } from '@/lib/base64';
import { decodeAscii85, extractTextFromContent, parseCMap, parsePdf } from '@/features/content/pdf.parser';

const ascii = (text: string) => Uint8Array.from(text, (c) => c.charCodeAt(0));

function concat(...parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

const SENTENCE = 'La photosynthese transforme la lumiere en energie chimique pour la plante et produit de l oxygene.';

describe('extractTextFromContent', () => {
  it('lit Tj, TJ et les chaînes échappées', () => {
    const text = extractTextFromContent('BT (Bon\\(jour\\)) Tj 0 -14 Td [(Sal) -10 (ut)] TJ ET', new Map());
    expect(text).toContain('Bon(jour)');
    expect(text).toContain('Salut');
  });

  it('sépare les mots sur un grand écart TJ et les lignes sur un déplacement vertical', () => {
    const text = extractTextFromContent('BT [(un) -300 (deux)] TJ 0 -14 Td (trois) Tj ET');
    expect(text).toContain('un deux');
    expect(text).toContain('\ntrois');
  });

  it('traduit les chaînes hexadécimales avec la table ToUnicode', () => {
    const cmap = parseCMap('beginbfchar <0001> <0041> endbfchar beginbfrange <0002> <0003> <0042> endbfrange');
    const fonts = new Map([['F1', cmap]]);
    expect(extractTextFromContent('BT /F1 12 Tf <000100020003> Tj ET', fonts)).toContain('ABC');
  });

  it('applique la table de la police courante aux chaînes littérales, sans toucher aux autres', () => {
    const fonts = new Map([['F2', parseCMap('beginbfchar <41> <0058> endbfchar')]]);
    const text = extractTextFromContent('BT /F1 12 Tf (A) Tj 50 0 Td /F2 12 Tf (A) Tj ET', fonts);
    expect(text).toBe('A X');
  });

  it('ne coupe pas les mots d’un PDF qui place chaque lettre séparément', () => {
    const fonts = new Map([['F4', parseCMap('beginbfchar <0001> <0048> <0002> <0069> <0003> <0020> endbfchar')]]);
    const glyphs = 'BT /F4 14 Tf 1 0 0 -1 10 0 Tm 0 -13 Td <0001> Tj 10 0 Td <0002> Tj ET BT /F4 14 Tf 1 0 0 -1 10 0 Tm 15 -13 Td <0003> Tj 4 0 Td <0001> Tj ET';
    expect(extractTextFromContent(glyphs, fonts)).toBe('Hi H');
  });

  it('ignore le texte hors des blocs BT/ET', () => {
    expect(extractTextFromContent('(caché) Tj BT (vu) Tj ET')).not.toContain('caché');
  });
});

describe('base64ToBytes', () => {
  it('décode le texte, avec ou sans retour à la ligne', () => {
    expect(String.fromCharCode(...base64ToBytes('SGVsbG8g\nd29ybGQh'))).toBe('Hello world!');
    expect(String.fromCharCode(...base64ToBytes('QQ=='))).toBe('A');
  });
});

describe('decodeAscii85', () => {
  it('décode le texte de référence', () => {
    const decoded = decodeAscii85('87cURD]i,"Ebo80~>');
    expect(String.fromCharCode(...decoded)).toBe('Hello World!');
  });
});

describe('parsePdf', () => {
  /** Même structure qu'un export Word : pages, police composite avec largeurs, table ToUnicode. */
  function wordLikePdf(): Uint8Array {
    const cmap = pako.deflate(ascii('beginbfrange <0001> <0003> <0041> endbfrange beginbfchar <0004> <0020> endbfchar'));
    const repeat = '<0001000200030004> Tj <00010002> Tj '.repeat(20);
    const page = pako.deflate(
      ascii(`/P <</MCID 0>> BDC q BT /F1 12 Tf 1 0 0 1 72 700 Tm ${repeat} ET Q EMC q BT /F2 10 Tf 1 0 0 1 72 680 Tm (\\351t\\351 \\(ok\\)) Tj ET Q`),
    );
    return concat(
      ascii('%PDF-1.7\n1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n2 0 obj\n<</Type/Pages/Kids[3 0 R]/Resources<</Font<</F1 5 0 R/F2 8 0 R>>>>>>\nendobj\n'),
      ascii('3 0 obj\n<</Type/Page/Parent 2 0 R/Contents 4 0 R>>\nendobj\n'),
      ascii(`4 0 obj\n<</Filter/FlateDecode/Length ${page.length}>>\nstream\n`),
      page,
      ascii('\nendstream\nendobj\n'),
      ascii('5 0 obj\n<</Type/Font/Subtype/Type0/Encoding/Identity-H/DescendantFonts[6 0 R]/ToUnicode 7 0 R>>\nendobj\n'),
      ascii('6 0 obj\n<</Type/Font/Subtype/CIDFontType2/DW 500/W[1[600 600 600 250]]>>\nendobj\n'),
      ascii(`7 0 obj\n<</Filter/FlateDecode/Length ${cmap.length}>>\nstream\n`),
      cmap,
      ascii('\nendstream\nendobj\n'),
      ascii('8 0 obj\n<</Type/Font/Subtype/TrueType/Encoding/WinAnsiEncoding/FirstChar 32/Widths[250]>>\nendobj\n'),
    );
  }

  it('lit un PDF structuré comme un export Word, accents compris', () => {
    const result = parsePdf(wordLikePdf());
    expect(result.status).toBe('success');
    if (result.status !== 'success') return;
    expect(result.text.startsWith('ABC ABABC AB')).toBe(true);
    expect(result.text).toContain('été (ok)');
  });

  it('donne à chaque page ses propres polices, même de même nom', () => {
    const glyph = (code: string) => pako.deflate(ascii(`beginbfchar <0001> <${code}> endbfchar`));
    const content = (text: string) => pako.deflate(ascii(`BT /F1 12 Tf <${'0001'.repeat(50)}> Tj ET ${text}`));
    const object = (id: number, data: Uint8Array) =>
      concat(
        ascii(`${id} 0 obj\n<</Filter/FlateDecode/Length ${data.length}>>\nstream\n`),
        data,
        ascii('\nendstream\nendobj\n'),
      );
    const bytes = concat(
      ascii('%PDF-1.7\n1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n2 0 obj\n<</Type/Pages/Kids[3 0 R 4 0 R]>>\nendobj\n'),
      ascii('3 0 obj\n<</Type/Page/Contents 5 0 R/Resources<</Font<</F1 9 0 R>>>>>>\nendobj\n'),
      ascii('4 0 obj\n<</Type/Page/Contents 6 0 R/Resources<</Font<</F1 10 0 R>>>>>>\nendobj\n'),
      object(5, content('')),
      object(6, content('')),
      object(7, glyph('0041')),
      object(8, glyph('0042')),
      ascii('9 0 obj\n<</Subtype/Type0/ToUnicode 7 0 R>>\nendobj\n10 0 obj\n<</Subtype/Type0/ToUnicode 8 0 R>>\nendobj\n'),
    );
    const result = parsePdf(bytes);
    expect(result).toEqual({ status: 'success', text: `${'A'.repeat(50)}\n${'B'.repeat(50)}` });
  });

  it('lit un flux compressé', () => {
    const stream = pako.deflate(ascii(`BT (${SENTENCE}) Tj ET`));
    const bytes = concat(ascii('%PDF-1.4\n1 0 obj\n<</Filter/FlateDecode>>\nstream\n'), stream, ascii('\nendstream\n'));
    expect(parsePdf(bytes)).toEqual({ status: 'success', text: SENTENCE });
  });

  it('refuse un fichier qui n’est pas un PDF', () => {
    expect(parsePdf(ascii('bonjour'))).toEqual({ status: 'error', reason: 'unreadable' });
  });

  it('signale un PDF protégé', () => {
    const bytes = ascii(`%PDF-1.4\ntrailer << /Encrypt 5 0 R >>\nstream\nBT (${SENTENCE}) Tj ET\nendstream`);
    expect(parsePdf(bytes)).toEqual({ status: 'error', reason: 'protected' });
  });

  it('signale un PDF scanné : des images, pas de texte', () => {
    const bytes = ascii('%PDF-1.4\n<< /Subtype /Image >>\nstream\nxxxx\nendstream');
    expect(parsePdf(bytes)).toEqual({ status: 'error', reason: 'scanned' });
  });

  it('signale un PDF sans texte ni image', () => {
    expect(parsePdf(ascii('%PDF-1.4\n'))).toEqual({ status: 'error', reason: 'no_text' });
  });
});
