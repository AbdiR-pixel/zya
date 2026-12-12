import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Book,
  Brain,
  Calculator,
  Dna,
  Flask,
  Gavel,
  Globe,
  Language,
  Laptop,
  Lightning,
  Palette,
  Stethoscope,
  type Icon,
} from '@/components/icons';
import { radius } from '@/constants/spacing';
import type { MoodColor, TintName } from '@/constants/colors';
import { COURSES } from '@/content';
import { courseSubjectId } from '@/features/content/course.mapper';
import { useTheme } from '@/theme';

export type SubjectIconOption = { key: string; label: string; icon: Icon; tint: TintName };

/** Choix proposés pour une matière. La clé est enregistrée dans la colonne `emoji` existante. */
export const SUBJECT_ICONS: readonly SubjectIconOption[] = [
  { key: 'book', label: 'Livre', icon: Book, tint: 'blue' },
  { key: 'math', label: 'Mathématiques', icon: Calculator, tint: 'violet' },
  { key: 'physics', label: 'Physique', icon: Lightning, tint: 'amber' },
  { key: 'computer', label: 'Informatique', icon: Laptop, tint: 'teal' },
  { key: 'chemistry', label: 'Chimie', icon: Flask, tint: 'rose' },
  { key: 'geography', label: 'Géographie', icon: Globe, tint: 'green' },
  { key: 'psychology', label: 'Psychologie', icon: Brain, tint: 'rose' },
  { key: 'art', label: 'Arts', icon: Palette, tint: 'amber' },
  { key: 'medicine', label: 'Médecine', icon: Stethoscope, tint: 'teal' },
  { key: 'law', label: 'Droit', icon: Gavel, tint: 'violet' },
  { key: 'languages', label: 'Langues', icon: Language, tint: 'blue' },
  { key: 'biology', label: 'Biologie', icon: Dna, tint: 'green' },
];

export const DEFAULT_SUBJECT_ICON = 'book';

/** Les matières déjà créées gardent leur choix : chaque ancien émoji a son icône. */
const FROM_EMOJI: Record<string, string> = {
  '📘': 'book',
  '📐': 'math',
  '⚡': 'physics',
  '💻': 'computer',
  '🧪': 'chemistry',
  '🌍': 'geography',
  '🧠': 'psychology',
  '🎨': 'art',
  '🩺': 'medicine',
  '⚖️': 'law',
};

export function subjectIconKey(value: string | undefined): string {
  const key = value ? (FROM_EMOJI[value] ?? value) : DEFAULT_SUBJECT_ICON;
  return SUBJECT_ICONS.some((option) => option.key === key) ? key : DEFAULT_SUBJECT_ICON;
}

export function subjectIconOption(value: string | undefined): SubjectIconOption {
  const key = subjectIconKey(value);
  return SUBJECT_ICONS.find((option) => option.key === key) ?? (SUBJECT_ICONS[0] as SubjectIconOption);
}

export type SubjectIconProps = {
  /** Valeur enregistrée sur la matière : clé d'icône ou ancien émoji. */
  value?: string;
  /** Taille de la tuile. */
  size?: number;
  /** Plein quand la matière est active ou sélectionnée, contour sinon. */
  filled?: boolean;
  /** Posée sur une carte déjà teintée : la tuile s'efface. */
  onCard?: boolean;
};

/** Tuile teintée d'une matière. Décorative : le nom de la matière porte le sens. */
export function SubjectIcon({ value, size = 44, filled = false, onCard = false }: SubjectIconProps) {
  const { colors } = useTheme();
  const option = subjectIconOption(value);
  const tint = colors.tints[option.tint];
  const Glyph = option.icon;
  return (
    <View
      accessible={false}
      style={[
        styles.tile,
        { width: size, height: size, borderRadius: size >= 40 ? radius.md : radius.full, backgroundColor: onCard ? 'rgba(255,255,255,0.08)' : tint.soft },
      ]}
    >
      <Glyph size={size >= 50 ? 28 : size >= 40 ? 24 : 20} color={tint.strong} weight={filled ? 'fill' : 'regular'} />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', justifyContent: 'center' },
});

/** Humeur d'une matière ajoutée à la main, d'après la teinte de son icône (le lagon reste à l'action). */
const TINT_MOOD: Record<TintName, MoodColor> = { blue: 'sky', violet: 'lilac', amber: 'sun', teal: 'moss', rose: 'berry', green: 'moss' };

/** Couleur d'une matière partout dans l'app : celle de son cours intégré, sinon celle de son icône. */
export function subjectMood(subject: { id: string; emoji?: string }): MoodColor {
  const course = COURSES.find((item) => courseSubjectId(item.id) === subject.id);
  return course ? course.mood : TINT_MOOD[subjectIconOption(subject.emoji).tint];
}
