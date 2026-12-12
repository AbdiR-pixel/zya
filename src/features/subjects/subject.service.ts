import { subjectsRepository } from '@/db/subjects.repository';
import { createId } from '@/lib/ids';
import { validateSubjectName } from '@/lib/validation';
import type { Subject } from '@/types';

export type SubjectInput = { name: string; description?: string; emoji?: string };
export type ServiceResult<T> = { ok: true; value: T } | { ok: false; message: string };

/**
 * Règle §46 : la validation et l'écriture vivent ici, jamais dans le composant.
 * Le formulaire ne fait que garder sa saisie locale et appeler `create`.
 */
export const subjectService = {
  async create(input: SubjectInput): Promise<ServiceResult<Subject>> {
    const name = validateSubjectName(input.name);
    if (!name.ok) return { ok: false, message: name.message };

    const now = Date.now();
    const subject: Subject = {
      id: createId('sub'),
      name: name.value,
      description: input.description?.trim() || undefined,
      emoji: input.emoji?.trim() || 'book',
      createdAt: now,
      updatedAt: now,
    };

    try {
      await subjectsRepository.insert(subject);
      return { ok: true, value: subject };
    } catch {
      return { ok: false, message: 'Impossible d’enregistrer cette matière. Réessaie.' };
    }
  },

  async update(id: string, input: SubjectInput): Promise<ServiceResult<Subject>> {
    const name = validateSubjectName(input.name);
    if (!name.ok) return { ok: false, message: name.message };

    const existing = await subjectsRepository.find(id);
    if (!existing) return { ok: false, message: 'Cette matière n’existe plus.' };

    const subject: Subject = {
      ...existing,
      name: name.value,
      description: input.description?.trim() || undefined,
      emoji: input.emoji?.trim() || existing.emoji,
      updatedAt: Date.now(),
    };

    try {
      await subjectsRepository.update(subject);
      return { ok: true, value: subject };
    } catch {
      return { ok: false, message: 'Impossible d’enregistrer les modifications. Réessaie.' };
    }
  },

  async remove(id: string): Promise<void> {
    await subjectsRepository.remove(id);
  },
};
