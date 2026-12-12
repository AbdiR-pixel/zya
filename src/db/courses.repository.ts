import type { SQLiteDatabase } from 'expo-sqlite';
import { COURSES } from '@/content';
import { COURSE_PREFIX, mapCourse } from '@/features/content/course.mapper';
import type { Course } from '@/content/types';

/**
 * Installe et met à jour les cours intégrés (src/content) dans SQLite.
 *
 * - Nouveau contenu : inséré avec une progression vierge.
 * - Contenu modifié : le texte est mis à jour, la progression (box, niveau, dates, favoris) est gardée.
 * - Contenu retiré d'un cours : ses cartes partent avec leurs révisions.
 * - Contenu inchangé (même empreinte) : rien n'est écrit.
 * Les cartes ajoutées à la main par l'utilisatrice dans un cours ne sont jamais touchées.
 */
export async function syncCourses(db: SQLiteDatabase, courses: readonly Course[] = COURSES, now: number = Date.now()): Promise<void> {
  for (const [index, course] of courses.entries()) {
    const rows = mapCourse(course, now);
    const installed = await db.getFirstAsync<{ fingerprint: string }>(
      `SELECT v.fingerprint FROM course_versions v JOIN subjects s ON s.id = ?
       WHERE v.courseId = ?`,
      [rows.subject.id, course.id],
    );
    if (installed?.fingerprint === rows.fingerprint) continue;

    await db.withTransactionAsync(async () => {
      const { subject } = rows;
      // Le premier cours du registre apparaît en tête à l'installation.
      await db.runAsync(
        `INSERT OR IGNORE INTO subjects (id, name, description, emoji, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)`,
        [subject.id, subject.name, subject.description ?? null, subject.emoji ?? null, subject.createdAt, now + courses.length - index],
      );
      await db.runAsync('UPDATE subjects SET name = ?, description = ?, emoji = ? WHERE id = ?', [
        subject.name,
        subject.description ?? null,
        subject.emoji ?? null,
        subject.id,
      ]);

      for (const document of rows.documents) {
        await db.runAsync(
          `INSERT OR IGNORE INTO documents (id, subjectId, title, type, createdAt) VALUES (?, ?, ?, ?, ?)`,
          [document.id, document.subjectId, document.title, document.type, document.createdAt],
        );
        await db.runAsync('UPDATE documents SET title = ?, type = ?, createdAt = ? WHERE id = ?', [
          document.title,
          document.type,
          document.createdAt,
          document.id,
        ]);
      }

      for (const card of rows.cards) {
        const choices = card.choices ? JSON.stringify(card.choices) : null;
        const steps = card.steps ? JSON.stringify(card.steps) : null;
        await db.runAsync(
          `INSERT OR IGNORE INTO cards
            (id, subjectId, documentId, type, question, answer, explanation, choices, correctIndex,
             difficulty, level, box, nextReviewAt, createdAt, formula, steps)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            card.id, card.subjectId, card.documentId ?? null, card.type, card.question, card.answer,
            card.explanation ?? null, choices, card.correctIndex ?? null, card.difficulty,
            card.level, card.box, card.nextReviewAt, card.createdAt, card.formula ?? null, steps,
          ],
        );
        await db.runAsync(
          `UPDATE cards SET documentId = ?, type = ?, question = ?, answer = ?, explanation = ?, choices = ?,
             correctIndex = ?, difficulty = ?, createdAt = ?, formula = ?, steps = ?
           WHERE id = ?`,
          [
            card.documentId ?? null, card.type, card.question, card.answer, card.explanation ?? null, choices,
            card.correctIndex ?? null, card.difficulty, card.createdAt, card.formula ?? null, steps, card.id,
          ],
        );
      }

      // Nettoyage : cartes et chapitres intégrés qui n'existent plus dans le cours.
      const keepCards = new Set(rows.cards.map((card) => card.id));
      const existing = await db.getAllAsync<{ id: string }>(
        `SELECT id FROM cards WHERE subjectId = ? AND substr(id, 1, ${COURSE_PREFIX.length}) = ?`,
        [subject.id, COURSE_PREFIX],
      );
      for (const { id } of existing) {
        if (keepCards.has(id)) continue;
        await db.runAsync('DELETE FROM reviews WHERE cardId = ?', [id]);
        await db.runAsync('DELETE FROM cards WHERE id = ?', [id]);
      }
      const keepDocs = new Set(rows.documents.map((document) => document.id));
      const docs = await db.getAllAsync<{ id: string }>(
        `SELECT id FROM documents WHERE subjectId = ? AND type = 'course'`,
        [subject.id],
      );
      for (const { id } of docs) {
        if (!keepDocs.has(id)) await db.runAsync('DELETE FROM documents WHERE id = ?', [id]);
      }

      await db.runAsync(
        `INSERT INTO course_versions (courseId, fingerprint, syncedAt) VALUES (?, ?, ?)
         ON CONFLICT(courseId) DO UPDATE SET fingerprint = excluded.fingerprint, syncedAt = excluded.syncedAt`,
        [course.id, rows.fingerprint, now],
      );
    });
  }
}
