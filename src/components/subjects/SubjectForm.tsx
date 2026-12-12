import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { spacing } from '@/constants/spacing';
import { Button, Input, Txt } from '@/components/kit';
import { PressableScale } from '@/components/kit/PressableScale';
import { radius } from '@/constants/spacing';
import { SUBJECT_ICONS, subjectIconKey } from '@/components/subjects/SubjectIcon';
import { useTheme } from '@/theme';

export type SubjectFormValues = { name: string; description: string; emoji: string };

export type SubjectFormProps = {
  initial?: Partial<SubjectFormValues>;
  submitLabel: string;
  submitting?: boolean;
  error?: string;
  onSubmit: (values: SubjectFormValues) => void;
};

/**
 * Formulaire de matière — composant AUTONOME (§46).
 *
 * L'état de saisie vit ici et nulle part ailleurs : le parent ne se rerend pas
 * à chaque caractère, donc le champ ne perd jamais le focus ni sa valeur.
 * La soumission est séparée de la saisie (onChange → état local, onSubmit → service).
 */
export function SubjectForm({ initial, submitLabel, submitting, error, onSubmit }: SubjectFormProps) {
  const { colors } = useTheme();
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [emoji, setEmoji] = useState(subjectIconKey(initial?.emoji));
  const descriptionRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleSubmit = useCallback(() => {
    onSubmit({ name, description, emoji });
  }, [description, emoji, name, onSubmit]);

  return (
    <View style={styles.form}>
      <Input
        label="Nom"
        value={name}
        onChangeText={setName}
        placeholder="Mathématiques"
        autoFocus
        returnKeyType="next"
        maxLength={40}
        error={error}
        onSubmitEditing={() => descriptionRef.current?.focus()}
      />
      <Input
        ref={descriptionRef}
        label="Description (facultatif)"
        value={description}
        onChangeText={setDescription}
        placeholder="Analyse et algèbre"
        returnKeyType="done"
        maxLength={80}
        onSubmitEditing={handleSubmit}
      />
      <View style={styles.emojiBlock}>
        <Txt variant="eyebrow" tone="primary">
          Icône
        </Txt>
        <View style={styles.emojiRow}>
          {SUBJECT_ICONS.map((item) => {
            const selected = item.key === emoji;
            const tint = colors.tints[item.tint];
            const Glyph = item.icon;
            return (
              <PressableScale
                key={item.key}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={item.label}
                onPress={() => setEmoji(item.key)}
                scaleTo={0.9}
                style={[
                  styles.emoji,
                  {
                    backgroundColor: selected ? tint.soft : colors.surfaceMuted,
                    borderColor: selected ? colors.ink : 'transparent',
                  },
                ]}
              >
                <Glyph size={24} color={selected ? tint.strong : colors.inkMuted} weight={selected ? 'fill' : 'regular'} />
              </PressableScale>
            );
          })}
        </View>
      </View>
      <Button label={submitLabel} onPress={handleSubmit} loading={submitting} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.lg },
  emojiBlock: { gap: spacing.xs },
  emojiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  emoji: {
    // Six par ligne sur un téléphone courant, moins sur un petit écran : jamais sous 48 px.
    flexBasis: 48,
    flexGrow: 1,
    maxWidth: 72,
    height: 52,
    borderRadius: radius.md,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
