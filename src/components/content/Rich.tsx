import React from 'react';
import { Text, type TextStyle } from 'react-native';
import { Txt, type TxtProps } from '@/components/kit/Txt';
import { fontFamilies, typography } from '@/constants/typography';
import { hasMarkup, needsParens, parseRich, plainText, toScript, type RichNode } from '@/features/content/rich';

const VULGAR: Record<string, string> = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾', '1/5': '⅕', '1/6': '⅙', '1/8': '⅛' };
const toPlain = (nodes: RichNode[]) => nodes.map((node) => (node.kind === 'text' ? node.text : '#')).join('').trim();

export type RichProps = Omit<TxtProps, 'children' | 'raw'> & { text: string };

/**
 * Texte d'un cours intégré (indices, exposants, fractions, gras), dans la typographie de `Txt`.
 * Sans balisage, c'est un `Txt` brut : les cartes de l'utilisatrice s'affichent comme avant.
 */
export function Rich({ text, variant = 'body', accessibilityLabel, ...rest }: RichProps) {
  if (!hasMarkup(text)) {
    return (
      <Txt variant={variant} accessibilityLabel={accessibilityLabel} {...rest} raw>
        {text}
      </Txt>
    );
  }
  const base = typography[variant] as TextStyle;
  const size = base.fontSize ?? 16;
  const bold: TextStyle = {
    fontFamily: base.fontFamily?.startsWith('Bricolage') ? fontFamilies.display : fontFamilies.bodyBold,
  };
  const small: TextStyle = { fontSize: Math.round(size * 0.72) };

  const render = (nodes: RichNode[], key: string): React.ReactNode[] =>
    nodes.map((node, index) => {
      const k = `${key}.${index}`;
      switch (node.kind) {
        case 'text':
          return node.text;
        case 'br':
          return '\n';
        case 'b':
          return (
            <Text key={k} style={bold}>
              {render(node.children, k)}
            </Text>
          );
        case 'sub':
        case 'sup': {
          const onlyText = node.children.every((child) => child.kind === 'text');
          const raw = node.children.map((child) => (child.kind === 'text' ? child.text : '')).join('');
          const script = onlyText ? toScript(raw, node.kind) : null;
          if (script) return script;
          // Exposant de plusieurs termes (« β(1/T − 1/T₀) », « −t/τ ») : React Native ne sait pas le
          // remonter, et en petit sur la ligne il se lirait comme un produit. On l'écrit e^(…).
          if (node.kind === 'sup' && (!onlyText || needsParens(node.children))) {
            return (
              <Text key={k}>
                {'^('}
                {render(node.children, k)}
                {')'}
              </Text>
            );
          }
          return (
            <Text key={k} style={small}>
              {render(node.children, k)}
            </Text>
          );
        }
        case 'sq': {
          const wrap = needsParens(node.children);
          return (
            // Le signe √ précède déjà la balise dans le texte.
            <Text key={k}>
              {wrap ? '(' : ''}
              {render(node.children, k)}
              {wrap ? ')' : ''}
            </Text>
          );
        }
        case 'fr': {
          // ½, ¼, ¾… : un seul signe, sans ambiguïté devant un produit (« ½CρAv² »).
          const vulgar = VULGAR[`${toPlain(node.num)}/${toPlain(node.den)}`];
          if (vulgar) return vulgar;
          const top = needsParens(node.num, true);
          const bottom = needsParens(node.den);
          return (
            <Text key={k}>
              {top ? '(' : ''}
              {render(node.num, `${k}n`)}
              {top ? ')' : ''}
              {'/'}
              {bottom ? '(' : ''}
              {render(node.den, `${k}d`)}
              {bottom ? ')' : ''}
            </Text>
          );
        }
        default:
          return <Text key={k}>{render(node.children, k)}</Text>;
      }
    });

  return (
    <Txt variant={variant} accessibilityLabel={accessibilityLabel ?? plainText(text)} {...rest} raw>
      {render(parseRich(text), 'r')}
    </Txt>
  );
}
