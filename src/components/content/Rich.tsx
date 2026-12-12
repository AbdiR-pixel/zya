import React from 'react';
import { Text, type TextStyle } from 'react-native';
import { Txt, type TxtProps } from '@/components/kit/Txt';
import { fontFamilies, typography } from '@/constants/typography';
import { hasMarkup, needsParens, parseRich, plainText, toScript, type RichNode } from '@/features/content/rich';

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
          const top = needsParens(node.num);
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
