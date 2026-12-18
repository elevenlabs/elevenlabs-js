import type * as core from '../../../../../core';
import {
  FindSimilarVoicesVoicesRequestCategory,
  findSimilarVoicesVoicesRequestCategory,
} from '../../types/FindSimilarVoicesVoicesRequestCategory';

export interface BodyGetSimilarLibraryVoicesV1SimilarVoicesPost {
  /** Voice category used for filtering */
  category?: FindSimilarVoicesVoicesRequestCategory;
  /** Gender used for filtering */
  gender?: string;
  /** Age used for filtering */
  age?: string;
  /** Use-case used for filtering */
  useCases?: string | string[];
  /** Filter voices with a minimum notice period of the given number of days. */
  minNoticePeriodDays?: number;
  /** Include/exclude voices with custom rates */
  includeCustomRates?: boolean;
  /** Include/exclude voices that are live moderated */
  includeLiveModerated?: boolean;
  /** Filter voices by public owner ID */
  ownerId?: string;
  audioFile?: core.file.Uploadable;
  /** Threshold for voice similarity between provided sample and library voices. Values range from 0 to 2. The smaller the value the more similar voices will be returned. */
  similarityThreshold?: number;
  /** Number of most similar voices to return. If similarity_threshold is provided, less than this number of voices may be returned. Values range from 1 to 100. */
  topK?: number;
}
