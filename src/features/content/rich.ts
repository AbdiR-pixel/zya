/**
 * Petit balisage des cours intégrés (voir `src/content/types.ts`), lu à la main :
 * Hermes supporte mal les grosses expressions régulières.
 *
 * Reconnu : <b>, <sub>, <sup>, <br>, <span class="fr"><span>a</span><span>b</span></span> (fraction),
 * <span class="sq">x</span> (racine), entités &nbsp; &lt; &gt; &amp; &quot; &#39;.
 * Toute autre balise est ignorée (son texte est gardé).
 */

export type RichNode =
  | { kind: 'text'; text: string }
  | { kind: 'br' }
  | { kind: 'b' | 'sub' | 'sup' | 'sq' | 'group'; children: RichNode[] }
  | { kind: 'fr'; num: RichNode[]; den: RichNode[] };

const ENTITIES: Record<string, string> = {
  nbsp: ' ',
  lt: '<',
  gt: '>',
  amp: '&',
  quot: '"',
  '#39': "'",
};

/** Le texte contient-il du balisage ? Sinon on l'affiche tel quel. */
export function hasMarkup(text: string): boolean {
  return text.includes('<') || text.includes('&');
}

function decodeEntities(text: string): string {
  if (!text.includes('&')) return text;
  let out = '';
  let i = 0;
  while (i < text.length) {
    const ch = text[i]!;
    if (ch === '&') {
      const end = text.indexOf(';', i);
      if (end > i && end - i <= 6) {
        const name = text.slice(i + 1, end);
        const value = ENTITIES[name];
        if (value !== undefined) {
          out += value;
          i = end + 1;
          continue;
        }
      }
    }
    out += ch;
    i += 1;
  }
  return out;
}

type Frame = { kind: 'root' | 'b' | 'sub' | 'sup' | 'sq' | 'group' | 'fr' | 'span'; children: RichNode[] };

function pushText(target: RichNode[], text: string) {
  if (!text) return;
  const last = target[target.length - 1];
  if (last && last.kind === 'text') last.text += text;
  else target.push({ kind: 'text', text });
}

/** Ferme un cadre et le rattache à son parent. */
function close(stack: Frame[]) {
  const frame = stack.pop();
  const parent = stack[stack.length - 1];
  if (!frame || !parent) return;
  if (frame.kind === 'fr') {
    const groups: RichNode[][] = [];
    for (const child of frame.children) if (child.kind === 'group') groups.push(child.children);
    parent.children.push({ kind: 'fr', num: groups[0] ?? [], den: groups[1] ?? [] });
  } else if (frame.kind === 'span') {
    // Span sans classe connue : on garde son contenu sur place.
    parent.children.push(...frame.children);
  } else if (frame.kind !== 'root') {
    parent.children.push({ kind: frame.kind, children: frame.children });
  }
}

export function parseRich(input: string): RichNode[] {
  const stack: Frame[] = [{ kind: 'root', children: [] }];
  let i = 0;
  let buffer = '';
  const flush = () => {
    if (buffer) pushText(stack[stack.length - 1]!.children, decodeEntities(buffer));
    buffer = '';
  };

  while (i < input.length) {
    const ch = input[i]!;
    if (ch !== '<') {
      buffer += ch;
      i += 1;
      continue;
    }
    const end = input.indexOf('>', i);
    if (end === -1) {
      buffer += input.slice(i);
      break;
    }
    flush();
    const raw = input.slice(i + 1, end).trim();
    i = end + 1;
    const closing = raw.startsWith('/');
    const body = closing ? raw.slice(1).trim() : raw;
    const space = body.indexOf(' ');
    const name = (space === -1 ? body : body.slice(0, space)).replace('/', '').toLowerCase();
    const top = stack[stack.length - 1]!;

    if (name === 'br') {
      top.children.push({ kind: 'br' });
      continue;
    }
    if (name !== 'b' && name !== 'sub' && name !== 'sup' && name !== 'span') continue;

    if (closing) {
      // Ferme jusqu'au cadre correspondant ; une balise orpheline est ignorée.
      const target = name === 'span' ? ['fr', 'sq', 'group', 'span'] : [name];
      const at = (() => {
        for (let k = stack.length - 1; k > 0; k -= 1) if (target.includes(stack[k]!.kind)) return k;
        return -1;
      })();
      if (at === -1) continue;
      while (stack.length > at) close(stack);
      continue;
    }

    if (name === 'span') {
      const cls = body.includes('class="fr"') ? 'fr' : body.includes('class="sq"') ? 'sq' : null;
      const kind: Frame['kind'] = cls ?? (top.kind === 'fr' ? 'group' : 'span');
      stack.push({ kind, children: [] });
    } else {
      stack.push({ kind: name, children: [] });
    }
  }
  flush();
  while (stack.length > 1) close(stack);
  return stack[0]!.children;
}

/** Texte lisible, pour les lecteurs d'écran et les comparaisons. */
export function toPlain(nodes: RichNode[]): string {
  return nodes
    .map((node) => {
      switch (node.kind) {
        case 'text':
          return node.text;
        case 'br':
          return '\n';
        case 'fr':
          return `${toPlain(node.num)} sur ${toPlain(node.den)}`;
        // Le signe √ est déjà dans le texte, devant la balise (voir `sq` dans src/content/markup.ts).
        default:
          return toPlain(node.children);
      }
    })
    .join('');
}

export const plainText = (text: string | undefined): string => (text ? (hasMarkup(text) ? toPlain(parseRich(text)) : text) : '');

const SUB: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '−': '₋', '=': '₌', '(': '₍', ')': '₎',
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
};
const SUP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '−': '⁻', '=': '⁼', '(': '⁽', ')': '⁾', n: 'ⁿ', i: 'ⁱ', t: 'ᵗ', x: 'ˣ', j: 'ʲ', '.': '·',
};

/**
 * Indice ou exposant en caractères Unicode quand tous les caractères existent (V₁, x², e⁻ᵗ),
 * sinon `null` : l'affichage passe alors en petit corps.
 */
export function toScript(text: string, kind: 'sub' | 'sup'): string | null {
  const map = kind === 'sub' ? SUB : SUP;
  let out = '';
  for (const ch of text) {
    const mapped = map[ch];
    if (mapped === undefined) return null;
    out += mapped;
  }
  return out;
}

/** Une partie de fraction a besoin de parenthèses en ligne si elle n'est pas un seul terme. */
export function needsParens(nodes: RichNode[], numerator = false): boolean {
  const plain = toPlain(nodes).trim();
  // Numérateur : ce qui est déjà entre parenthèses ou crochets ne compte pas (« 2(P₁ − P₂)/… »).
  let depth = 0;
  for (const ch of plain) {
    if (numerator && (ch === '(' || ch === '[')) depth += 1;
    else if (numerator && (ch === ')' || ch === ']')) depth = Math.max(0, depth - 1);
    else if (depth === 0 && (ch === ' ' || ch === '+' || ch === '−' || ch === '-' || ch === '/' || ch === '·' || ch === '×')) return true;
  }
  return nodes.some((node) => node.kind === 'fr');
}
