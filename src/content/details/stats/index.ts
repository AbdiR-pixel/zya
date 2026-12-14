import type { CourseDetails } from '../types';
import { desc } from './desc';
import { biv } from './biv';
import { norm } from './norm';
import { ic } from './ic';
import { anova } from './anova';

/** Statistique et analyse de données : une fiche détaillée par carte du fil. */
export const statsDetails: CourseDetails = { desc, biv, norm, ic, anova };
