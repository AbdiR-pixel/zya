import pako from 'pako';

/**
 * Lecture PDF pure, sans accès au fichier ni à Expo : testable directement.
 *
 * Suit la structure du document (pages, ressources, polices, formulaires, flux d'objets)
 * et calcule les positions avec les vraies largeurs de caractères pour retrouver mots et lignes.
 * Tout passe par un lecteur écrit à la main : pas d'expression régulière sur plusieurs Mo,
 * que le moteur du téléphone ne supporte pas bien.
 *
 * Ne gère ni les PDF chiffrés ni l'OCR : ces cas renvoient une raison précise.
 * Limite connue : une police sans table ToUnicode et à encodage maison sort du bruit.
 * Le texte passe donc toujours par une prévisualisation avant de créer des cartes.
 */
export type PdfParseResult =
  | { status: 'success'; text: string }
  | { status: 'error'; reason: 'unreadable' | 'scanned' | 'protected' | 'no_text' };

export type PdfFont = {
  toUnicode?: Map<number, string>;
  codeBytes?: 1 | 2;
  /** Pour un code sans table ToUnicode. Sans encodage : Windows-1252, le plus courant. */
  encoding?: Map<number, string>;
  /** Police composite sans table : les codes ne disent rien du texte. */
  composite?: boolean;
  widths?: Map<number, number>;
  defaultWidth?: number;
};

/** Écart dans un tableau TJ (millièmes de cadratin) au-delà duquel un espace sépare deux mots. */
const WORD_GAP = 180;
const MAX_DEPTH = 32;
const MAX_FORM_DEPTH = 4;
const MAX_PAGES = 5000;

class PdfName {
  constructor(public readonly name: string) {}
}
class PdfString {
  constructor(public readonly bytes: string) {}
}
class PdfRef {
  constructor(public readonly id: number) {}
}
class PdfKeyword {
  constructor(public readonly word: string) {}
}
class PdfDict {
  constructor(public readonly entries: Map<string, PdfValue>) {}
}
type PdfValue = number | boolean | null | PdfName | PdfString | PdfRef | PdfDict | PdfValue[];

function bytesToLatin1(bytes: Uint8Array): string {
  let out = '';
  const CHUNK = 8192;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    out += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return out;
}

function isSpace(code: number): boolean {
  return code === 32 || code === 10 || code === 13 || code === 9 || code === 12 || code === 0;
}

function isDelimiter(code: number): boolean {
  // ( ) < > [ ] { } / %
  return (
    code === 40 || code === 41 || code === 60 || code === 62 || code === 91 ||
    code === 93 || code === 123 || code === 125 || code === 47 || code === 37
  );
}

function hexValue(code: number): number {
  if (code >= 48 && code <= 57) return code - 48;
  if (code >= 65 && code <= 70) return code - 55;
  if (code >= 97 && code <= 102) return code - 87;
  return -1;
}

/** Lit la syntaxe PDF : la même pour les objets, les flux de contenu et les tables de caractères. */
class Lexer {
  constructor(
    private readonly text: string,
    public pos = 0,
  ) {}

  skipSpace(): void {
    const { text } = this;
    while (this.pos < text.length) {
      const code = text.charCodeAt(this.pos);
      if (isSpace(code)) {
        this.pos += 1;
      } else if (code === 37) {
        while (this.pos < text.length) {
          const inner = text.charCodeAt(this.pos);
          if (inner === 10 || inner === 13) break;
          this.pos += 1;
        }
      } else {
        return;
      }
    }
  }

  /** Valeur suivante, ou mot-clé (opérateur, `obj`, `stream`…). `undefined` en fin de texte. */
  next(depth = 0): PdfValue | PdfKeyword | undefined {
    const { text } = this;
    for (;;) {
      this.skipSpace();
      if (this.pos >= text.length) return undefined;
      const code = text.charCodeAt(this.pos);
      if (code === 40) return this.readLiteral();
      if (code === 47) return this.readName();
      if (code === 60) {
        if (text.charCodeAt(this.pos + 1) !== 60) return this.readHex();
        this.pos += 2;
        return this.readDict(depth + 1);
      }
      if (code === 91) {
        this.pos += 1;
        return this.readList(93, depth + 1);
      }
      if (isDelimiter(code)) {
        // Délimiteur isolé dans un fichier abîmé : on avance pour ne jamais boucler.
        this.pos += 1;
        continue;
      }
      return this.readWord();
    }
  }

  private readWord(): PdfValue | PdfKeyword {
    const { text } = this;
    const start = this.pos;
    while (this.pos < text.length) {
      const code = text.charCodeAt(this.pos);
      if (isSpace(code) || isDelimiter(code)) break;
      this.pos += 1;
    }
    const word = text.slice(start, this.pos);
    const first = word.charCodeAt(0);
    if ((first >= 48 && first <= 57) || first === 43 || first === 45 || first === 46) {
      const value = Number(word);
      if (!Number.isNaN(value)) return value;
    }
    if (word === 'true') return true;
    if (word === 'false') return false;
    if (word === 'null') return null;
    return new PdfKeyword(word);
  }

  private readName(): PdfName {
    const { text } = this;
    this.pos += 1;
    let out = '';
    while (this.pos < text.length) {
      const code = text.charCodeAt(this.pos);
      if (isSpace(code) || isDelimiter(code)) break;
      if (code === 35) {
        const high = hexValue(text.charCodeAt(this.pos + 1));
        const low = hexValue(text.charCodeAt(this.pos + 2));
        if (high >= 0 && low >= 0) {
          out += String.fromCharCode(high * 16 + low);
          this.pos += 3;
          continue;
        }
      }
      out += text.charAt(this.pos);
      this.pos += 1;
    }
    return new PdfName(out);
  }

  private readLiteral(): PdfString {
    const { text } = this;
    this.pos += 1;
    let depth = 1;
    let out = '';
    while (this.pos < text.length) {
      const char = text.charAt(this.pos);
      this.pos += 1;
      if (char === '\\') {
        const escaped = text.charAt(this.pos);
        this.pos += 1;
        if (escaped === 'n') out += '\n';
        else if (escaped === 'r') out += '\r';
        else if (escaped === 't') out += '\t';
        else if (escaped === 'b') out += '\b';
        else if (escaped === 'f') out += '\f';
        else if (escaped === '\r') {
          if (text.charAt(this.pos) === '\n') this.pos += 1;
        } else if (escaped === '\n') {
          // Fin de ligne échappée : rien à ajouter.
        } else if (escaped >= '0' && escaped <= '7') {
          let value = escaped.charCodeAt(0) - 48;
          for (let i = 0; i < 2; i += 1) {
            const digit = text.charCodeAt(this.pos);
            if (digit < 48 || digit > 55) break;
            value = value * 8 + digit - 48;
            this.pos += 1;
          }
          out += String.fromCharCode(value & 255);
        } else {
          out += escaped;
        }
      } else if (char === '(') {
        depth += 1;
        out += char;
      } else if (char === ')') {
        depth -= 1;
        if (depth === 0) break;
        out += char;
      } else {
        out += char;
      }
    }
    return new PdfString(out);
  }

  private readHex(): PdfString {
    const { text } = this;
    this.pos += 1;
    let out = '';
    let high = -1;
    while (this.pos < text.length) {
      const code = text.charCodeAt(this.pos);
      this.pos += 1;
      if (code === 62) break;
      const value = hexValue(code);
      if (value < 0) continue;
      if (high < 0) {
        high = value;
      } else {
        out += String.fromCharCode(high * 16 + value);
        high = -1;
      }
    }
    if (high >= 0) out += String.fromCharCode(high * 16);
    return new PdfString(out);
  }

  private readList(close: number, depth: number): PdfValue[] {
    const { text } = this;
    const items: PdfValue[] = [];
    if (depth > MAX_DEPTH) return items;
    for (;;) {
      this.skipSpace();
      if (this.pos >= text.length) return items;
      if (text.charCodeAt(this.pos) === close && (close !== 62 || text.charCodeAt(this.pos + 1) === 62)) {
        this.pos += close === 62 ? 2 : 1;
        return items;
      }
      const value = this.next(depth);
      if (value === undefined) return items;
      if (value instanceof PdfKeyword) {
        if (value.word === 'R' && items.length >= 2) {
          items.pop();
          const id = items.pop();
          items.push(new PdfRef(typeof id === 'number' ? id : -1));
        } else if (value.word === 'endobj' || value.word === 'stream') {
          // Dictionnaire jamais refermé : on rend ce qu'on a au lieu d'avaler la suite.
          this.pos -= value.word.length;
          return items;
        }
        continue;
      }
      items.push(value);
    }
  }

  private readDict(depth: number): PdfDict {
    const items = this.readList(62, depth);
    const entries = new Map<string, PdfValue>();
    for (let i = 0; i + 1 < items.length; i += 2) {
      const key = items[i];
      if (key instanceof PdfName) entries.set(key.name, items[i + 1] as PdfValue);
      else i -= 1;
    }
    return new PdfDict(entries);
  }

  /** Après l'opérateur `ID` d'une image en ligne : saute ses octets jusqu'à `EI`. */
  skipInlineImage(): void {
    const { text } = this;
    let cursor = this.pos;
    for (;;) {
      const end = text.indexOf('EI', cursor);
      if (end === -1) {
        this.pos = text.length;
        return;
      }
      const after = text.charCodeAt(end + 2);
      if (isSpace(text.charCodeAt(end - 1)) && (Number.isNaN(after) || isSpace(after))) {
        this.pos = end + 2;
        return;
      }
      cursor = end + 2;
    }
  }
}

export function decodeAscii85(input: string): Uint8Array {
  const out: number[] = [];
  let group: number[] = [];
  const flush = (values: number[], count: number) => {
    let value = 0;
    for (const digit of values) value = value * 85 + digit;
    for (let i = 0; i < count; i += 1) out.push(Math.floor(value / 256 ** (3 - i)) % 256);
  };
  for (let i = 0; i < input.length; i += 1) {
    const char = input.charAt(i);
    if (char === '~') break;
    if (char === 'z' && group.length === 0) {
      out.push(0, 0, 0, 0);
    } else if (char >= '!' && char <= 'u') {
      group.push(char.charCodeAt(0) - 33);
      if (group.length === 5) {
        flush(group, 4);
        group = [];
      }
    }
  }
  if (group.length > 1) {
    const count = group.length - 1;
    while (group.length < 5) group.push(84);
    flush(group, count);
  }
  return Uint8Array.from(out);
}

function decodeAsciiHex(input: string): Uint8Array {
  const out: number[] = [];
  let high = -1;
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code === 62) break;
    const value = hexValue(code);
    if (value < 0) continue;
    if (high < 0) {
      high = value;
    } else {
      out.push(high * 16 + value);
      high = -1;
    }
  }
  if (high >= 0) out.push(high * 16);
  return Uint8Array.from(out);
}

/** Un flux tronqué rend quand même ce qui a pu être décompressé. */
function inflate(data: Uint8Array): Uint8Array {
  try {
    return pako.inflate(data);
  } catch {
    const inflator = new pako.Inflate();
    inflator.push(data, true);
    const chunks = (inflator as unknown as { chunks?: Uint8Array[] }).chunks ?? [];
    if (chunks.length === 0) throw new Error('flux illisible');
    const out = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
    let offset = 0;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.length;
    }
    return out;
  }
}

type PdfObject = { value: PdfValue; stream?: { start: number; end: number } };

/** Le document : ses objets, numérotés, et les octets de leurs flux, décompressés à la demande. */
class PdfDocument {
  readonly objects = new Map<number, PdfObject>();
  private readonly inner = new Map<number, PdfValue>();

  constructor(
    private readonly raw: string,
    private readonly bytes: Uint8Array,
  ) {
    this.scan();
    this.readObjectStreams();
  }

  private scan(): void {
    const { raw } = this;
    let cursor = 0;
    for (;;) {
      const at = raw.indexOf('obj', cursor);
      if (at === -1) return;
      cursor = at + 3;
      const id = this.objectNumberBefore(at);
      if (id === null) continue;

      const lexer = new Lexer(raw, at + 3);
      const value = lexer.next();
      if (value === undefined || value instanceof PdfKeyword) continue;
      const object: PdfObject = { value };
      cursor = lexer.pos;

      lexer.skipSpace();
      if (raw.startsWith('stream', lexer.pos)) {
        let start = lexer.pos + 6;
        if (raw.charAt(start) === '\r') start += 1;
        if (raw.charAt(start) === '\n') start += 1;
        const length = value instanceof PdfDict ? value.entries.get('Length') : undefined;
        const declared = typeof length === 'number' ? start + length : -1;
        // La longueur annoncée n'est suivie que si `endstream` est bien là : certains fichiers mentent.
        const near = declared >= 0 ? raw.indexOf('endstream', declared) : -1;
        const end = near !== -1 && near - declared <= 4 ? declared : raw.indexOf('endstream', start);
        if (end === -1) {
          object.stream = { start, end: raw.length };
          cursor = raw.length;
        } else {
          object.stream = { start, end };
          cursor = end + 9;
        }
      }
      this.objects.set(id, object);
    }
  }

  /** Remonte depuis `obj` : « 12 0 obj ». Écarte `endobj` et les faux positifs. */
  private objectNumberBefore(at: number): number | null {
    const { raw } = this;
    let i = at - 1;
    const skipSpaces = () => {
      const from = i;
      while (i >= 0 && isSpace(raw.charCodeAt(i))) i -= 1;
      return from !== i;
    };
    const skipDigits = () => {
      const end = i;
      while (i >= 0 && raw.charCodeAt(i) >= 48 && raw.charCodeAt(i) <= 57) i -= 1;
      return end !== i;
    };
    if (!skipSpaces() && at > 0 && !(raw.charCodeAt(i) >= 48 && raw.charCodeAt(i) <= 57)) return null;
    if (!skipDigits() || !skipSpaces()) return null;
    const end = i + 1;
    if (!skipDigits()) return null;
    return Number(raw.slice(i + 1, end));
  }

  private readObjectStreams(): void {
    for (const object of this.objects.values()) {
      if (!object.stream || !(object.value instanceof PdfDict)) continue;
      const type = this.resolve(object.value.entries.get('Type'));
      if (!(type instanceof PdfName) || type.name !== 'ObjStm') continue;
      try {
        const count = this.resolve(object.value.entries.get('N'));
        const first = this.resolve(object.value.entries.get('First'));
        if (typeof count !== 'number' || typeof first !== 'number') continue;
        const content = this.streamText(object);
        const header = new Lexer(content);
        for (let i = 0; i < count; i += 1) {
          const id = header.next();
          const offset = header.next();
          if (typeof id !== 'number' || typeof offset !== 'number') break;
          const value = new Lexer(content, first + offset).next();
          if (value !== undefined && !(value instanceof PdfKeyword)) this.inner.set(id, value);
        }
      } catch {
        // Flux d'objets illisible : le reste du document reste exploitable.
      }
    }
  }

  object(id: number): PdfObject | undefined {
    const direct = this.objects.get(id);
    if (direct) return direct;
    const value = this.inner.get(id);
    return value === undefined ? undefined : { value };
  }

  resolve(value: PdfValue | undefined): PdfValue | undefined {
    let current = value;
    for (let guard = 0; guard < 16 && current instanceof PdfRef; guard += 1) {
      current = this.object(current.id)?.value;
    }
    return current instanceof PdfRef ? undefined : current;
  }

  dict(value: PdfValue | undefined): PdfDict | undefined {
    const resolved = this.resolve(value);
    return resolved instanceof PdfDict ? resolved : undefined;
  }

  streamText(object: PdfObject): string {
    if (!object.stream) return '';
    const { start, end } = object.stream;
    const dict = object.value instanceof PdfDict ? object.value : undefined;
    const filter = this.resolve(dict?.entries.get('Filter') ?? dict?.entries.get('F'));
    const filters = (Array.isArray(filter) ? filter : filter === undefined ? [] : [filter])
      .map((item) => this.resolve(item))
      .map((item) => (item instanceof PdfName ? item.name : ''));

    let data = this.bytes.subarray(start, end);
    for (const name of filters) {
      if (name === 'FlateDecode' || name === 'Fl') data = inflate(data);
      else if (name === 'ASCII85Decode' || name === 'A85') data = decodeAscii85(bytesToLatin1(data));
      else if (name === 'ASCIIHexDecode' || name === 'AHx') data = decodeAsciiHex(bytesToLatin1(data));
      else throw new Error(`filtre non géré : ${name}`);
    }
    return bytesToLatin1(data);
  }
}

function utf16beToString(bytes: string): string {
  let out = '';
  for (let i = 0; i + 1 < bytes.length; i += 2) {
    out += String.fromCharCode(bytes.charCodeAt(i) * 256 + bytes.charCodeAt(i + 1));
  }
  return out;
}

function codeOf(bytes: string): number {
  let code = 0;
  for (let i = 0; i < bytes.length; i += 1) code = code * 256 + bytes.charCodeAt(i);
  return code;
}

/** Table ToUnicode. Le résultat est utilisable tel quel comme police. */
export function parseCMap(stream: string): PdfFont {
  const toUnicode = new Map<number, string>();
  const lexer = new Lexer(stream);
  let codeBytes: 1 | 2 | undefined;
  const setWidth = (bytes: string) => {
    if (codeBytes === undefined && bytes.length > 0) codeBytes = bytes.length === 1 ? 1 : 2;
  };
  let mode: 'char' | 'range' | null = null;
  let operands: PdfValue[] = [];
  for (;;) {
    const token = lexer.next();
    if (token === undefined) break;
    if (token instanceof PdfKeyword) {
      mode = token.word === 'beginbfchar' ? 'char' : token.word === 'beginbfrange' ? 'range' : null;
      operands = [];
      continue;
    }
    if (mode === null) continue;
    operands.push(token);
    if (mode === 'char' && operands.length === 2) {
      const [code, target] = operands;
      if (code instanceof PdfString && target instanceof PdfString) {
        setWidth(code.bytes);
        toUnicode.set(codeOf(code.bytes), utf16beToString(target.bytes));
      }
      operands = [];
    } else if (mode === 'range' && operands.length === 3) {
      const [low, high, target] = operands;
      if (low instanceof PdfString && high instanceof PdfString) {
        setWidth(low.bytes);
        const from = codeOf(low.bytes);
        const to = codeOf(high.bytes);
        if (to >= from && to - from <= 65535) {
          for (let code = from; code <= to; code += 1) {
            if (Array.isArray(target)) {
              const item = target[code - from];
              if (item instanceof PdfString) toUnicode.set(code, utf16beToString(item.bytes));
            } else if (target instanceof PdfString && target.bytes.length >= 2) {
              const head = target.bytes.slice(0, -2);
              const last = codeOf(target.bytes.slice(-2)) + (code - from);
              toUnicode.set(code, utf16beToString(head) + String.fromCharCode(last & 0xffff));
            }
          }
        }
      }
      operands = [];
    }
  }
  return { toUnicode, codeBytes };
}

/** Différences entre Windows-1252 et Latin-1, sur 0x80–0x9F. */
const WIN_ANSI_HIGH =
  '€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008dŽ\u008f\u0090‘’“”•–—˜™š›œ\u009džŸ';
const MAC_ROMAN_HIGH =
  'ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ';

function winAnsi(code: number): string {
  return code >= 0x80 && code <= 0x9f ? WIN_ANSI_HIGH.charAt(code - 0x80) : String.fromCharCode(code);
}

function macRoman(code: number): string {
  return code >= 0x80 ? MAC_ROMAN_HIGH.charAt(code - 0x80) : String.fromCharCode(code);
}

const GLYPH_NAMES: Record<string, string> = {
  space: ' ', exclam: '!', quotedbl: '"', numbersign: '#', dollar: '$', percent: '%', ampersand: '&',
  quotesingle: "'", parenleft: '(', parenright: ')', asterisk: '*', plus: '+', comma: ',', hyphen: '-',
  period: '.', slash: '/', zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
  seven: '7', eight: '8', nine: '9', colon: ':', semicolon: ';', less: '<', equal: '=', greater: '>',
  question: '?', at: '@', bracketleft: '[', backslash: '\\', bracketright: ']', underscore: '_',
  braceleft: '{', bar: '|', braceright: '}', quoteleft: '‘', quoteright: '’', quotedblleft: '“',
  quotedblright: '”', guillemotleft: '«', guillemotright: '»', endash: '–', emdash: '—', bullet: '•',
  ellipsis: '…', fi: 'fi', fl: 'fl', ff: 'ff', ffi: 'ffi', ffl: 'ffl', oe: 'œ', OE: 'Œ', ae: 'æ', AE: 'Æ',
  agrave: 'à', aacute: 'á', acircumflex: 'â', adieresis: 'ä', Agrave: 'À', Acircumflex: 'Â',
  ccedilla: 'ç', Ccedilla: 'Ç', egrave: 'è', eacute: 'é', ecircumflex: 'ê', edieresis: 'ë',
  Egrave: 'È', Eacute: 'É', Ecircumflex: 'Ê', Edieresis: 'Ë', icircumflex: 'î', idieresis: 'ï',
  Icircumflex: 'Î', Idieresis: 'Ï', ocircumflex: 'ô', odieresis: 'ö', Ocircumflex: 'Ô', ugrave: 'ù',
  ucircumflex: 'û', udieresis: 'ü', Ugrave: 'Ù', Ucircumflex: 'Û', ydieresis: 'ÿ', degree: '°',
  minus: '−', multiply: '×', divide: '÷', euro: '€', nbspace: ' ',
};

function glyphToText(name: string): string | undefined {
  if (name.length === 1) return name;
  const known = GLYPH_NAMES[name];
  if (known !== undefined) return known;
  if (name.startsWith('uni') && name.length === 7) {
    const code = parseInt(name.slice(3), 16);
    if (!Number.isNaN(code)) return String.fromCharCode(code);
  }
  return undefined;
}

function readEncoding(doc: PdfDocument, value: PdfValue | undefined): Map<number, string> | undefined {
  const encoding = doc.resolve(value);
  const base = (name: string | undefined) => {
    const map = new Map<number, string>();
    if (name === 'MacRomanEncoding') for (let code = 32; code < 256; code += 1) map.set(code, macRoman(code));
    else for (let code = 32; code < 256; code += 1) map.set(code, winAnsi(code));
    return map;
  };
  if (encoding instanceof PdfName) return base(encoding.name);
  if (!(encoding instanceof PdfDict)) return undefined;
  const baseName = doc.resolve(encoding.entries.get('BaseEncoding'));
  const map = base(baseName instanceof PdfName ? baseName.name : undefined);
  const differences = doc.resolve(encoding.entries.get('Differences'));
  if (Array.isArray(differences)) {
    let code = 0;
    for (const item of differences) {
      const entry = doc.resolve(item);
      if (typeof entry === 'number') {
        code = entry;
      } else if (entry instanceof PdfName) {
        const text = glyphToText(entry.name);
        if (text !== undefined) map.set(code, text);
        else map.delete(code);
        code += 1;
      }
    }
  }
  return map;
}

function readCidWidths(doc: PdfDocument, value: PdfValue | undefined): Map<number, number> {
  const widths = new Map<number, number>();
  const list = doc.resolve(value);
  if (!Array.isArray(list)) return widths;
  for (let i = 0; i < list.length; ) {
    const first = doc.resolve(list[i]);
    const second = doc.resolve(list[i + 1]);
    if (typeof first !== 'number') break;
    if (Array.isArray(second)) {
      second.forEach((width, offset) => {
        const resolved = doc.resolve(width);
        if (typeof resolved === 'number') widths.set(first + offset, resolved);
      });
      i += 2;
    } else {
      const width = doc.resolve(list[i + 2]);
      if (typeof second === 'number' && typeof width === 'number' && second - first <= 65535) {
        for (let code = first; code <= second; code += 1) widths.set(code, width);
      }
      i += 3;
    }
  }
  return widths;
}

function readFont(doc: PdfDocument, font: PdfDict): PdfFont {
  const result: PdfFont = {};
  const toUnicode = doc.resolve(font.entries.get('ToUnicode'));
  const ref = font.entries.get('ToUnicode');
  if (ref instanceof PdfRef && !(toUnicode instanceof PdfName)) {
    const object = doc.object(ref.id);
    if (object?.stream) {
      try {
        result.toUnicode = parseCMap(doc.streamText(object)).toUnicode;
      } catch {
        // Table illisible : la police reste lue avec son encodage.
      }
    }
  }

  const subtype = doc.resolve(font.entries.get('Subtype'));
  if (subtype instanceof PdfName && subtype.name === 'Type0') {
    result.composite = true;
    result.codeBytes = 2;
    const descendants = doc.resolve(font.entries.get('DescendantFonts'));
    const descendant = Array.isArray(descendants) ? doc.dict(descendants[0]) : undefined;
    if (descendant) {
      result.widths = readCidWidths(doc, descendant.entries.get('W'));
      const fallback = doc.resolve(descendant.entries.get('DW'));
      result.defaultWidth = typeof fallback === 'number' ? fallback : 1000;
    }
    return result;
  }

  result.codeBytes = 1;
  result.encoding = readEncoding(doc, font.entries.get('Encoding'));
  const widthList = doc.resolve(font.entries.get('Widths'));
  const firstChar = doc.resolve(font.entries.get('FirstChar'));
  if (Array.isArray(widthList) && typeof firstChar === 'number') {
    result.widths = new Map();
    widthList.forEach((width, offset) => {
      const resolved = doc.resolve(width);
      if (typeof resolved === 'number') result.widths?.set(firstChar + offset, resolved);
    });
    const descriptor = doc.dict(font.entries.get('FontDescriptor'));
    const missing = doc.resolve(descriptor?.entries.get('MissingWidth'));
    result.defaultWidth = typeof missing === 'number' ? missing : 0;
  }
  return result;
}

type Matrix = [number, number, number, number, number, number];
const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];

function multiply(a: Matrix, b: Matrix): Matrix {
  return [
    a[0] * b[0] + a[1] * b[2],
    a[0] * b[1] + a[1] * b[3],
    a[2] * b[0] + a[3] * b[2],
    a[2] * b[1] + a[3] * b[3],
    a[4] * b[0] + a[5] * b[2] + b[4],
    a[4] * b[1] + a[5] * b[3] + b[5],
  ];
}

type Resources = {
  font: (name: string) => PdfFont | undefined;
  form?: (name: string) => { content: string; resources: Resources } | undefined;
};

/** Écrit le texte et déduit espaces et retours à la ligne des positions. */
class TextWriter {
  readonly parts: string[] = [];
  private lastChar = '\n';
  private lastY: number | null = null;
  private endX: number | null = null;
  private lastRunLength = 0;
  private lastRunEstimated = false;

  place(x: number, y: number, em: number): void {
    if (this.lastY !== null && Math.abs(y - this.lastY) > em * 0.6) {
      this.append('\n');
    } else if (this.endX !== null) {
      // Sans largeurs connues, la fin du texte précédent est approximative : tolérance plus large.
      const tolerance = this.lastRunEstimated ? em * (0.3 + 0.15 * this.lastRunLength) : em * 0.2;
      if (x - this.endX > tolerance) this.space();
    }
    this.lastY = y;
  }

  append(text: string): void {
    if (!text) return;
    if (text === '\n' && this.lastChar === '\n') return;
    this.parts.push(text);
    this.lastChar = text.charAt(text.length - 1);
  }

  space(): void {
    if (this.lastChar !== ' ' && this.lastChar !== '\n') this.append(' ');
  }

  finishRun(endX: number, length: number, estimated: boolean): void {
    this.endX = endX;
    this.lastRunLength = length;
    this.lastRunEstimated = estimated;
  }

  newBlock(): void {
    this.append('\n');
    this.endX = null;
    this.lastY = null;
  }
}

function runContent(content: string, resources: Resources, writer: TextWriter, depth: number): void {
  const lexer = new Lexer(content);
  const stack: Matrix[] = [];
  let ctm: Matrix = IDENTITY;
  let tm: Matrix = IDENTITY;
  let tlm: Matrix = IDENTITY;
  let inText = false;
  let font: PdfFont | undefined;
  let fontSize = 12;
  let charSpacing = 0;
  let wordSpacing = 0;
  let hScale = 1;
  let leading = 0;
  let operands: PdfValue[] = [];

  const em = (matrix: Matrix) => Math.abs(fontSize) * Math.hypot(matrix[2], matrix[3]) || 12;

  const advance = (distance: number) => {
    tm = [tm[0], tm[1], tm[2], tm[3], tm[4] + distance * tm[0], tm[5] + distance * tm[1]];
  };

  const show = (bytes: string) => {
    if (!bytes) return;
    const start = multiply(tm, ctm);
    writer.place(start[4], start[5], em(start));
    const step = font?.codeBytes ?? 1;
    let glyphs = 0;
    let estimated = false;
    for (let i = 0; i + step <= bytes.length; i += step) {
      const code = step === 1 ? bytes.charCodeAt(i) : bytes.charCodeAt(i) * 256 + bytes.charCodeAt(i + 1);
      let text = font?.toUnicode?.get(code);
      if (text === undefined && !font?.composite) {
        text = font?.encoding?.get(code) ?? (code >= 32 ? winAnsi(code) : undefined);
      }
      if (text !== undefined) writer.append(text);
      const known = font?.widths?.get(code) ?? font?.defaultWidth;
      if (known === undefined) estimated = true;
      const width = known ?? 500;
      const spacing = charSpacing + (step === 1 && code === 32 ? wordSpacing : 0);
      advance(((width / 1000) * fontSize + spacing) * hScale);
      glyphs += 1;
    }
    writer.finishRun(multiply(tm, ctm)[4], glyphs, estimated);
  };

  const nextLine = (x: number, y: number) => {
    tlm = multiply([1, 0, 0, 1, x, y], tlm);
    tm = tlm;
  };

  const numberAt = (index: number) => {
    const value = operands[index];
    return typeof value === 'number' ? value : 0;
  };

  for (;;) {
    const token = lexer.next();
    if (token === undefined) break;
    if (!(token instanceof PdfKeyword)) {
      operands.push(token);
      if (operands.length > 512) operands.shift();
      continue;
    }

    switch (token.word) {
      case 'q':
        stack.push(ctm);
        break;
      case 'Q':
        ctm = stack.pop() ?? ctm;
        break;
      case 'cm':
        if (operands.length >= 6) {
          ctm = multiply(
            [numberAt(0), numberAt(1), numberAt(2), numberAt(3), numberAt(4), numberAt(5)],
            ctm,
          );
        }
        break;
      case 'BT':
        inText = true;
        tm = IDENTITY;
        tlm = IDENTITY;
        break;
      case 'ET':
        inText = false;
        break;
      case 'Tf': {
        const name = operands[operands.length - 2];
        const size = operands[operands.length - 1];
        if (name instanceof PdfName) font = resources.font(name.name);
        if (typeof size === 'number') fontSize = size;
        break;
      }
      case 'Tc':
        charSpacing = numberAt(0);
        break;
      case 'Tw':
        wordSpacing = numberAt(0);
        break;
      case 'Tz':
        hScale = numberAt(0) / 100 || 1;
        break;
      case 'TL':
        leading = numberAt(0);
        break;
      case 'Td':
        nextLine(numberAt(0), numberAt(1));
        break;
      case 'TD':
        leading = -numberAt(1);
        nextLine(numberAt(0), numberAt(1));
        break;
      case 'Tm':
        if (operands.length >= 6) {
          tm = [numberAt(0), numberAt(1), numberAt(2), numberAt(3), numberAt(4), numberAt(5)];
          tlm = tm;
        }
        break;
      case 'T*':
        nextLine(0, -(leading || Math.abs(fontSize) * 1.2));
        break;
      case 'Tj': {
        const text = operands[operands.length - 1];
        if (inText && text instanceof PdfString) show(text.bytes);
        break;
      }
      case "'":
      case '"': {
        if (token.word === '"') {
          wordSpacing = numberAt(0);
          charSpacing = numberAt(1);
        }
        nextLine(0, -(leading || Math.abs(fontSize) * 1.2));
        const text = operands[operands.length - 1];
        if (inText && text instanceof PdfString) show(text.bytes);
        break;
      }
      case 'TJ': {
        const list = operands[operands.length - 1];
        if (inText && Array.isArray(list)) {
          for (const item of list) {
            if (item instanceof PdfString) {
              show(item.bytes);
            } else if (typeof item === 'number') {
              advance((-item / 1000) * fontSize * hScale);
              if (item < -WORD_GAP) writer.space();
              writer.finishRun(multiply(tm, ctm)[4], 0, false);
            }
          }
        }
        break;
      }
      case 'Do': {
        const name = operands[operands.length - 1];
        if (name instanceof PdfName && depth < MAX_FORM_DEPTH) {
          const form = resources.form?.(name.name);
          if (form) {
            writer.newBlock();
            runContent(form.content, form.resources, writer, depth + 1);
            writer.newBlock();
          }
        }
        break;
      }
      case 'ID':
        lexer.skipInlineImage();
        break;
      default:
        break;
    }
    operands = [];
  }
}

/** Relit un flux de contenu avec les polices données, nommées comme dans le flux. */
export function extractTextFromContent(content: string, fonts: Map<string, PdfFont> = new Map()): string {
  const writer = new TextWriter();
  runContent(content, { font: (name) => fonts.get(name) }, writer, 0);
  return writer.parts.join('');
}

class PageReader {
  private readonly fontCache = new Map<PdfDict, PdfFont>();

  constructor(private readonly doc: PdfDocument) {}

  fontFrom(value: PdfValue | undefined): PdfFont | undefined {
    const dict = this.doc.dict(value);
    if (!dict) return undefined;
    let font = this.fontCache.get(dict);
    if (!font) {
      font = readFont(this.doc, dict);
      this.fontCache.set(dict, font);
    }
    return font;
  }

  resources(value: PdfValue | undefined): Resources {
    const { doc } = this;
    const dict = doc.dict(value);
    const fonts = doc.dict(dict?.entries.get('Font'));
    const forms = doc.dict(dict?.entries.get('XObject'));
    const own: Resources = {
      font: (name) => this.fontFrom(fonts?.entries.get(name)),
      form: (name) => {
        const ref = forms?.entries.get(name);
        const object = ref instanceof PdfRef ? doc.object(ref.id) : undefined;
        if (!object?.stream || !(object.value instanceof PdfDict)) return undefined;
        const subtype = doc.resolve(object.value.entries.get('Subtype'));
        if (!(subtype instanceof PdfName) || subtype.name !== 'Form') return undefined;
        const inner = object.value.entries.get('Resources');
        try {
          return { content: doc.streamText(object), resources: inner ? this.resources(inner) : own };
        } catch {
          return undefined;
        }
      },
    };
    return own;
  }

  /** Les pages dans l'ordre du document, avec leurs ressources héritées. */
  pages(): { contents: PdfValue | undefined; resources: PdfValue | undefined }[] {
    const { doc } = this;
    let root: PdfDict | undefined;
    const consider = (value: PdfValue) => {
      if (value instanceof PdfDict) {
        const type = doc.resolve(value.entries.get('Type'));
        if (type instanceof PdfName && type.name === 'Catalog') root = value;
      }
    };
    for (const object of doc.objects.values()) consider(object.value);
    if (!root) {
      for (const object of doc.objects.values()) {
        if (object.stream && object.value instanceof PdfDict) {
          const type = doc.resolve(object.value.entries.get('Type'));
          if (type instanceof PdfName && type.name === 'XRef') {
            const ref = doc.dict(object.value.entries.get('Root'));
            if (ref) root = ref;
          }
        }
      }
    }

    const pages: { contents: PdfValue | undefined; resources: PdfValue | undefined }[] = [];
    const seen = new Set<PdfDict>();
    const walk = (node: PdfDict | undefined, inherited: PdfValue | undefined) => {
      if (!node || seen.has(node) || pages.length >= MAX_PAGES) return;
      seen.add(node);
      const resources = node.entries.get('Resources') ?? inherited;
      const kids = doc.resolve(node.entries.get('Kids'));
      if (Array.isArray(kids)) {
        for (const kid of kids) walk(doc.dict(kid), resources);
      } else {
        pages.push({ contents: node.entries.get('Contents'), resources });
      }
    };
    walk(doc.dict(root?.entries.get('Pages')), undefined);
    return pages;
  }

  pageContent(value: PdfValue | undefined): string {
    const { doc } = this;
    const items = value instanceof PdfRef || !Array.isArray(value) ? [value] : value;
    const resolved = doc.resolve(value);
    const list = Array.isArray(resolved) ? resolved : items;
    const parts: string[] = [];
    for (const item of list) {
      if (!(item instanceof PdfRef)) continue;
      const object = doc.object(item.id);
      if (!object?.stream) continue;
      try {
        parts.push(doc.streamText(object));
      } catch {
        // Un flux illisible ne doit pas faire perdre le reste de la page.
      }
    }
    // Un même opérateur peut être coupé entre deux flux : on les relit comme un seul.
    return parts.join('\n');
  }

  /** Lecture normale, page par page. */
  readPages(): string {
    const writer = new TextWriter();
    for (const page of this.pages()) {
      const content = this.pageContent(page.contents);
      if (!content) continue;
      runContent(content, this.resources(page.resources), writer, 0);
      writer.newBlock();
    }
    return writer.parts.join('');
  }

  /** Repli pour un fichier dont l'arbre de pages est abîmé : tous les flux qui ressemblent à du texte. */
  readLoose(): string {
    const { doc } = this;
    const fonts = new Map<string, PdfValue>();
    for (const object of doc.objects.values()) {
      const entries = object.value instanceof PdfDict ? object.value.entries : undefined;
      const dict = doc.dict(entries?.get('Font'));
      if (dict) for (const [name, value] of dict.entries) if (!fonts.has(name)) fonts.set(name, value);
    }
    const resources: Resources = { font: (name) => this.fontFrom(fonts.get(name)) };
    const writer = new TextWriter();
    for (const object of doc.objects.values()) {
      if (!object.stream) continue;
      let text: string;
      try {
        text = doc.streamText(object);
      } catch {
        continue;
      }
      if (!looksLikeContent(text)) continue;
      runContent(text, resources, writer, 0);
      writer.newBlock();
    }
    return writer.parts.join('');
  }
}

/** Un flux de contenu est textuel. Une image lue par erreur contient surtout des octets de contrôle. */
function looksLikeContent(text: string): boolean {
  if (!text.includes('BT') || !text.includes('ET')) return false;
  const sample = text.slice(0, 2000);
  let control = 0;
  for (let i = 0; i < sample.length; i += 1) {
    const code = sample.charCodeAt(i);
    if (code < 9 || (code > 13 && code < 32) || code > 126) control += 1;
  }
  return control / Math.max(1, sample.length) < 0.1;
}

const LIGATURES: Record<string, string> = {
  'ﬀ': 'ff',
  'ﬁ': 'fi',
  'ﬂ': 'fl',
  'ﬃ': 'ffi',
  'ﬄ': 'ffl',
};

function cleanText(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const char = text.charAt(i);
    const code = text.charCodeAt(i);
    const ligature = LIGATURES[char];
    if (ligature) out += ligature;
    else if (code === 0xa0) out += ' ';
    // Caractères de contrôle, trait d'union conditionnel et caractère de remplacement : invisibles ou bruit.
    else if ((code < 32 && code !== 10) || code === 0xad || code === 0xfffd) continue;
    else out += char;
  }
  const lines = out.split('\n').map((line) => {
    let cleaned = '';
    let previousSpace = true;
    for (let i = 0; i < line.length; i += 1) {
      const char = line.charAt(i);
      const space = char === ' ' || char === '\t';
      if (!space) cleaned += char;
      else if (!previousSpace) cleaned += ' ';
      previousSpace = space;
    }
    return cleaned.endsWith(' ') ? cleaned.slice(0, -1) : cleaned;
  });
  const kept: string[] = [];
  for (const line of lines) {
    if (line !== '' || (kept.length > 0 && kept[kept.length - 1] !== '')) kept.push(line);
  }
  return kept.join('\n').trim();
}

/** Assez long, et fait de vraies lettres : un texte vide ou de bruit n'est pas exploitable. */
function isUsable(text: string): boolean {
  if (text.length < 80) return false;
  let letters = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122) || (code >= 0xc0 && code < 0xe000)) letters += 1;
  }
  return letters >= text.length * 0.4;
}

export function parsePdf(bytes: Uint8Array): PdfParseResult {
  const raw = bytesToLatin1(bytes);
  if (!raw.slice(0, 1024).includes('%PDF')) return { status: 'error', reason: 'unreadable' };
  if (raw.includes('/Encrypt')) return { status: 'error', reason: 'protected' };

  const doc = new PdfDocument(raw, bytes);
  const reader = new PageReader(doc);
  let text = '';
  try {
    text = cleanText(reader.readPages());
  } catch {
    text = '';
  }
  if (!isUsable(text)) text = cleanText(reader.readLoose());
  if (isUsable(text)) return { status: 'success', text };

  return { status: 'error', reason: raw.includes('/Image') ? 'scanned' : 'no_text' };
}

