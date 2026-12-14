import type { CourseDetails } from '../types';
import { plagiat } from './plagiat';
import { redaction } from './redaction';
import { style } from './style';
import { citer } from './citer';

/** Rédaction académique : une fiche détaillée par carte du fil. */
export const academicDetails: CourseDetails = { plagiat, redaction, style, citer };
