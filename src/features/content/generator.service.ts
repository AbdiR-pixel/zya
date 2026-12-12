import { createId } from '@/lib/ids';
import { shuffle } from '@/lib/shuffle';
import type { DraftCard } from '@/types';

/**
 * Générateur de supports 100 % local (§15 — niveau 1 obligatoire).
 *
 * Aucune IA, aucun réseau. Trois étapes :
 * 1. remettre le texte en forme : titres à part, lignes coupées par le PDF recollées ;
 * 2. repérer les définitions (« X est… », « X : … », « X is… », formules) ;
 * 3. écrire des questions naturelles, dans la langue du cours (français ou anglais).
 * Le résultat est TOUJOURS relu et sélectionné par l'utilisatrice avant création.
 */

const MAX_DRAFTS = 40;
const MAX_CLOZES = 8;
const MAX_TERM_WORDS = 6;
const MIN_DEFINITION = 12;
const MAX_ANSWER = 220;

export type Language = 'fr' | 'en';

type Definition = {
  /** Le terme tel qu'il sert dans la question, article compris (« la photosynthèse », « an energy system »). */
  term: string;
  /** Le terme sans article, pour les QCM et le repérage. */
  bare: string;
  answer: string;
  kind: 'is' | 'are' | 'means' | 'label' | 'formula';
  hasArticle: boolean;
};

type Block = { kind: 'heading' | 'paragraph'; text: string };

/* ----------------------------------------------------------------- Langue */

const FR_WORDS = new Set(['le', 'la', 'les', 'des', 'est', 'une', 'du', 'et', 'en', 'que', 'qui', 'dans', 'pour', 'sont', 'par', 'sur', 'au', 'avec', 'ce', 'cette']);
const EN_WORDS = new Set(['the', 'is', 'are', 'and', 'of', 'to', 'in', 'that', 'it', 'for', 'with', 'as', 'by', 'from', 'this', 'which', 'an', 'be', 'or', 'such']);

export function detectLanguage(text: string): Language {
  let fr = 0;
  let en = 0;
  for (const word of text.toLowerCase().split(/[^a-zàâäçéèêëîïôöûùüÿœ']+/).slice(0, 3000)) {
    if (FR_WORDS.has(word)) fr += 1;
    if (EN_WORDS.has(word)) en += 1;
  }
  return en > fr ? 'en' : 'fr';
}

/* ------------------------------------------------------- Mise en forme */

const BULLET = /^[\s•●▪◦‣\-–—*]+/;
const NUMBERING = /^(\d+([.)]\d*)*[.)]?|[a-z][.)]|[IVX]+[.)])\s+/i;

function normalize(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/ /g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/[‐‑]/g, '-')
    .trim();
}

function stripMarker(line: string): string {
  return line.replace(BULLET, '').replace(NUMBERING, '').trim();
}

const HEADING_WORDS = /^(chapitre|chapter|partie|part|section|leçon|lesson|module|unit[ée]?|introduction|conclusion|sommaire|summary|plan|annexe|appendix)\b/i;

/** Titre : court, sans ponctuation finale, ou explicitement « Chapitre 2 », « 1.3 Les lois ». */
function isHeading(line: string): boolean {
  const clean = line.trim();
  if (clean.length === 0 || clean.length > 80) return false;
  if (/[.!?;,]$/.test(clean)) return false;
  if (/[:=]/.test(clean.slice(1, -1)) && clean.length > 30) return false;
  if (HEADING_WORDS.test(clean)) return true;
  const words = clean.split(/\s+/).length;
  if (words <= 8 && /^[A-ZÀ-Ü0-9]/.test(clean) && !/\s(est|sont|is|are)\s/i.test(clean)) return true;
  return clean === clean.toUpperCase() && /[A-Z]/.test(clean);
}

/**
 * Recolle les lignes coupées par le PDF : une ligne continue la précédente tant que
 * celle-ci ne finit pas une phrase. Les mots coupés en fin de ligne (« transfor- / mation ») sont réunis.
 */
export function toBlocks(rawText: string): Block[] {
  const blocks: Block[] = [];
  let current = '';
  const flush = () => {
    const text = current.replace(/\s+/g, ' ').trim();
    if (text) blocks.push({ kind: 'paragraph', text });
    current = '';
  };
  for (const raw of normalize(rawText).split('\n')) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    const bulleted = BULLET.test(raw) || /^\d+[.)]\s/.test(line);
    if (!bulleted && isHeading(line) && !(current && /[a-zà-ÿ,]$/.test(current) && /^[a-zà-ÿ]/.test(line))) {
      flush();
      blocks.push({ kind: 'heading', text: stripMarker(line) });
      continue;
    }
    // Une ligne qui suit une phrase terminée commence un nouveau bloc : « Dérivée : … » ligne après ligne.
    if (bulleted || /[.!?]$/.test(current)) flush();
    if (current.endsWith('-') && /^[a-zà-ÿ]/.test(line)) {
      current = current.slice(0, -1) + stripMarker(line);
    } else {
      current = current ? `${current} ${bulleted ? stripMarker(line) : line}` : stripMarker(line);
    }
    // Une ligne qui finit une phrase et une liste à puces ferment le paragraphe.
    if (bulleted && /[.!?]$/.test(line)) flush();
  }
  flush();
  return blocks;
}

export function splitSentences(paragraph: string): string[] {
  const parts: string[] = [];
  let start = 0;
  for (let i = 0; i < paragraph.length; i += 1) {
    const c = paragraph.charAt(i);
    if (c !== '.' && c !== '!' && c !== '?') continue;
    const next = paragraph.charAt(i + 1);
    const after = paragraph.charAt(i + 2);
    // Pas de coupure dans « 3.5 », « e.g. », « M. Dupont ».
    if (next === '' || (next === ' ' && /[A-ZÀ-Ü0-9«"“(]/.test(after))) {
      const before = paragraph.slice(Math.max(0, i - 4), i);
      if (/\b(e\.g|i\.e|etc|cf|M|Mr|Dr|vs|fig|p)$/i.test(before)) continue;
      parts.push(paragraph.slice(start, i + 1).trim());
      start = i + 1;
    }
  }
  const rest = paragraph.slice(start).trim();
  if (rest) parts.push(rest);
  return parts.filter((sentence) => sentence.length > 0);
}

/* ----------------------------------------------------------- Définitions */

const FR_ARTICLE = /^(?:(?:les|le|la|un|une|des|du)\s+|l['’]\s*)/i;
const EN_ARTICLE = /^(the|a|an)\s+/i;
const PRONOUN_SUBJECT = /^(il|elle|ils|elles|on|ce|cela|ceci|cette|ces|c['’]|ça|it|this|that|these|those|they|there|he|she|we|you|i|which|what)\b/i;

/** Étiquettes qui annoncent une information sans être des notions (« Important : », « Key formula: »). */
const LABELS = new Set([
  'important', 'remarque', 'note', 'nb', 'attention', 'rappel', 'exemple', 'exemples', 'définition', 'définitions',
  'propriété', 'théorème', 'formule', 'formule clé', 'à retenir', 'conclusion', 'résumé', 'astuce', 'méthode',
  'example', 'examples', 'definition', 'remark', 'warning', 'tip', 'key formula', 'formula', 'key point',
  'summary', 'reminder', 'property', 'theorem', 'method', 'key idea',
  'figure', 'fig', 'tableau', 'table', 'schéma', 'image', 'source', 'photo', 'graphique', 'chart', 'diagram',
]);

/** Une définition commence par un déterminant (« le processus… »), pas par un adjectif (« essentiels… »). */
const FR_DEFINITION_START = /^(le|la|les|l['’]|un|une|des|du|ce|celui|celle|ceux|celles|tout|toute|tous|toutes|l’ensemble|ensemble|quand|lorsque|chaque|deux|trois|plusieurs)\b/i;

const VERBS = {
  fr: /\s(est|sont|désigne|désignent|correspond à|correspondent à|signifie|représente|représentent|se définit comme|se définissent comme)\s/i,
  en: /\s(is|are|refers to|refer to|means|mean|is defined as|are defined as|describes|consists of|represents)\s/i,
};

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function lowerFirst(text: string): string {
  // Un sigle ou un nom propre garde sa majuscule (« ADN », « Newton »).
  const first = text.split(/\s/)[0] ?? '';
  if (first.length > 1 && first === first.toUpperCase()) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function finish(answer: string): string {
  const clean = answer.trim().replace(/\s+/g, ' ');
  const cut = clean.length > MAX_ANSWER ? `${clean.slice(0, MAX_ANSWER - 1).trimEnd()}…` : clean;
  return capitalize(cut);
}

function termWords(term: string): number {
  return term.split(/\s+/).filter(Boolean).length;
}

function plausibleTerm(term: string): boolean {
  if (term.length < 2 || termWords(term) > MAX_TERM_WORDS) return false;
  if (PRONOUN_SUBJECT.test(term)) return false;
  if (/[.!?;,]/.test(term)) return false;
  // Un terme est surtout fait de lettres, pas de chiffres ni de symboles.
  const letters = term.replace(/[^A-Za-zÀ-ÿ]/g, '').length;
  return letters >= term.replace(/\s/g, '').length * 0.6;
}

function fromVerbSentence(sentence: string, language: Language): Definition | null {
  const match = VERBS[language].exec(sentence);
  if (!match || match.index === undefined) return null;
  const term = sentence.slice(0, match.index).trim().replace(/^[«"“]|[»"”]$/g, '');
  const verb = (match[1] ?? '').toLowerCase();
  const rest = sentence.slice(match.index + match[0].length).trim();
  if (!plausibleTerm(term) || rest.length < MIN_DEFINITION) return null;
  if (/^(est|sont|is|are)$/.test(verb)) {
    if (language === 'fr' && !FR_DEFINITION_START.test(rest)) return null;
    // « is essential / is used / is located » décrivent sans définir.
    if (language === 'en' && /^(\w+ed|\w+ly|very|not|also|essential|important|necessary|possible|usually|often)\b/i.test(rest)) return null;
  }
  const article = language === 'fr' ? FR_ARTICLE : EN_ARTICLE;
  const bare = term.replace(article, '').trim();
  if (!bare) return null;
  const kind: Definition['kind'] = /^(sont|are)$/.test(verb)
    ? 'are'
    : /^(est|is)$/.test(verb)
      ? 'is'
      : 'means';
  // « est / is » se répète naturellement dans la réponse : « Le processus par lequel… ».
  const answer = kind === 'means' ? `${verb} ${rest}` : rest;
  return { term: lowerFirst(term), bare, answer: finish(answer.replace(/[.;]+$/, '')), kind, hasArticle: article.test(term) };
}

function fromLabelLine(text: string, language: Language): Definition | null {
  const colon = /^(.{2,70}?)\s*[:=]\s+(.+)$/.exec(text);
  if (!colon) return null;
  const left = (colon[1] ?? '').trim();
  const right = (colon[2] ?? '').trim();
  if (LABELS.has(left.toLowerCase())) {
    // « Définition : un chloroplaste est… » → on lit ce qui suit l'étiquette.
    const inner = fromVerbSentence(capitalize(right), language);
    if (inner) return inner;
    // « Key formula: Efficiency (%) = … » → une carte de formule.
    const formula = /^(.{2,60}?)\s*=\s*(.+)$/.exec(right);
    if (formula && formula[1] && formula[2]) {
      return {
        term: formula[1].trim(),
        bare: formula[1].trim(),
        answer: `${formula[1].trim()} = ${formula[2].trim()}`,
        kind: 'formula',
        hasArticle: false,
      };
    }
    return null;
  }
  if (!plausibleTerm(left) || right.length < MIN_DEFINITION) return null;
  // Un terme défini commence par une majuscule : « prioritaire Figure » vient d'une ligne recollée par erreur.
  if (!/^[A-ZÀ-Ü0-9«"“]/.test(left)) return null;
  return {
    term: left,
    bare: left.replace(language === 'fr' ? FR_ARTICLE : EN_ARTICLE, ''),
    answer: finish(right.replace(/[.;]+$/, '')),
    kind: 'label',
    hasArticle: false,
  };
}

/* -------------------------------------------------------------- Questions */

function question(def: Definition, language: Language): string {
  if (language === 'en') {
    switch (def.kind) {
      case 'formula':
        return `What is the formula for ${def.term}?`;
      case 'are':
        return `What are ${def.term}?`;
      case 'means':
        return `What does ${def.hasArticle ? def.term : `“${def.term}”`} mean?`;
      case 'label':
        return `What is “${def.term}”?`;
      default:
        return `What is ${def.hasArticle ? def.term : `“${def.term}”`}?`;
    }
  }
  switch (def.kind) {
    case 'formula':
      return `Quelle est la formule de « ${def.term} » ?`;
    case 'are':
    case 'is':
      return def.hasArticle
        ? `Qu’est-ce que ${def.term.replace(/^l['’]\s*/i, 'l’')} ?`
        : `Que désigne « ${def.term} » ?`;
    case 'means':
      return `Que signifie « ${def.term} » ?`;
    default:
      return `Que désigne « ${def.term} » ?`;
  }
}

function frElision(text: string): string {
  // « Qu’est-ce que un… » n'existe pas : « Qu’est-ce qu’un… ».
  return text.replace(/que (un|une|il|elle|on)\b/gi, 'qu’$1').replace(/que ([aeiouyéèêàâh])/gi, 'qu’$1');
}

function flashcard(def: Definition, language: Language): DraftCard {
  const text = question(def, language);
  return {
    tempId: createId('draft'),
    type: 'flashcard',
    question: language === 'fr' ? frElision(text) : text,
    answer: def.answer,
    difficulty: def.kind === 'formula' ? 'hard' : 'medium',
    selected: true,
  };
}

function truncate(text: string, max = 120): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}

/** QCM : la bonne définition, trois définitions voisines comme distracteurs plausibles (§53). */
function mcq(def: Definition, pool: Definition[], language: Language): DraftCard | null {
  const correct = truncate(def.answer);
  const distractors = shuffle(
    pool.filter((other) => other.bare !== def.bare && other.kind !== 'formula' && truncate(other.answer) !== correct),
  )
    .map((other) => truncate(other.answer))
    .filter((value, index, all) => all.indexOf(value) === index)
    .slice(0, 3);
  if (distractors.length < 3 || def.kind === 'formula') return null;
  const choices = shuffle([correct, ...distractors]);
  const correctIndex = choices.indexOf(correct);
  if (correctIndex < 0) return null;
  return {
    tempId: createId('draft'),
    type: 'mcq',
    question: language === 'en' ? `Which statement defines “${lowerFirst(def.bare)}”?` : `Quelle proposition définit « ${lowerFirst(def.bare)} » ?`,
    answer: correct,
    choices,
    correctIndex,
    difficulty: 'medium',
    selected: true,
  };
}

const STOPWORDS = new Set([
  'toujours', 'également', 'plusieurs', 'lorsqu', 'lorsque', 'pourquoi', 'certains', 'certaines', 'cependant',
  'notamment', 'ensemble', 'exemple', 'chacune', 'chacun', 'because', 'between', 'through', 'without', 'however',
  'usually', 'example', 'another', 'different', 'several', 'important',
]);

/** Texte à trous sur une vraie phrase : on retire une notion du cours, sinon le mot le plus porteur. */
function cloze(raw: string, terms: string[], language: Language): DraftCard | null {
  // « Important : … » : l'étiquette n'a pas sa place dans la phrase à compléter.
  const label = /^([^:]{2,25}):\s+/.exec(raw);
  const sentence = label && LABELS.has((label[1] ?? '').trim().toLowerCase()) ? raw.slice(label[0].length) : raw;
  if (sentence.length < 50 || sentence.length > 220 || !/[.!?]$/.test(sentence)) return null;
  // Une phrase qui commence en minuscule est un morceau de phrase, pas une phrase.
  if (!/^[A-ZÀ-Ü0-9«"“(]/.test(sentence)) return null;
  const words = sentence.split(/\s+/);
  // Le mot sans ponctuation ni élision : « l'électricité » donne « électricité ».
  const clean = (word: string) => word.replace(/^[a-z]{1,2}['’]/i, '').replace(/[.,;:!?()«»"“”']/g, '');
  const known = words.findIndex((word, index) => index > 0 && terms.includes(clean(word).toLowerCase()));
  const fallback = words
    .map((word, index) => ({ word: clean(word), index }))
    .filter(({ word, index }) => index > 0 && word.length >= 7 && /^[A-Za-zÀ-ÿ-]+$/.test(word) && !STOPWORDS.has(word.toLowerCase()))
    .sort((a, b) => b.word.length - a.word.length)[0];
  const index = known > 0 ? known : fallback?.index;
  if (index === undefined) return null;
  const target = clean(words[index] ?? '');
  if (!target) return null;
  const blanked = words.map((word, i) => (i === index ? word.replace(target, '_____') : word)).join(' ');
  return {
    tempId: createId('draft'),
    type: 'flashcard',
    question: language === 'en' ? `Fill in the blank: ${blanked}` : `Complète : ${blanked}`,
    answer: target,
    difficulty: 'medium',
    selected: true,
  };
}

/* --------------------------------------------------------------- Entrée */

export type GenerationSummary = {
  drafts: DraftCard[];
  flashcards: number;
  mcq: number;
  suggestedTitle: string;
  language: Language;
};

export function generateDrafts(rawText: string): GenerationSummary {
  const blocks = toBlocks(rawText);
  const language = detectLanguage(blocks.map((block) => block.text).join(' '));

  const definitions: Definition[] = [];
  const usedSentences = new Set<string>();
  const sentences: string[] = [];
  for (const block of blocks) {
    if (block.kind !== 'paragraph') continue;
    const label = fromLabelLine(block.text, language);
    if (label) {
      definitions.push(label);
      usedSentences.add(block.text);
      continue;
    }
    for (const sentence of splitSentences(block.text)) {
      const def = fromLabelLine(sentence, language) ?? fromVerbSentence(sentence, language);
      if (def) {
        definitions.push(def);
        usedSentences.add(sentence);
      } else {
        sentences.push(sentence);
      }
    }
  }

  // Une notion n'est définie qu'une fois : la première définition l'emporte.
  const unique = definitions.filter(
    (def, index) => definitions.findIndex((other) => other.bare.toLowerCase() === def.bare.toLowerCase()) === index,
  );

  const drafts: DraftCard[] = [];
  const seen = new Set<string>();
  const push = (draft: DraftCard | null) => {
    if (!draft || drafts.length >= MAX_DRAFTS) return;
    const key = draft.question.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    drafts.push(draft);
  };

  // 1. Les définitions donnent les meilleures cartes : fiche + QCM en alternance.
  unique.forEach((def, index) => {
    push(flashcard(def, language));
    if (index % 2 === 1) push(mcq(def, unique, language));
  });

  // 2. Complément : quelques phrases à trous, de préférence sur les notions du cours.
  const terms = unique.map((def) => def.bare.toLowerCase()).filter((term) => !term.includes(' '));
  let clozes = 0;
  for (const sentence of sentences) {
    if (clozes >= MAX_CLOZES || drafts.length >= MAX_DRAFTS) break;
    const before = drafts.length;
    push(cloze(sentence, terms, language));
    if (drafts.length > before) clozes += 1;
  }

  const firstHeading = blocks.find((block) => block.kind === 'heading');
  // « Chapter 1 — Introduction to Energy Systems » : la partie utile est après le numéro.
  const title = firstHeading?.text.replace(/^(chapitre|chapter|partie|part|leçon|lesson)\s*\d+\s*[—–:.-]\s*/i, '');
  return {
    drafts,
    flashcards: drafts.filter((d) => d.type === 'flashcard').length,
    mcq: drafts.filter((d) => d.type === 'mcq').length,
    suggestedTitle: title ? truncate(capitalize(title), 40) : language === 'en' ? 'New course' : 'Nouveau cours',
    language,
  };
}
