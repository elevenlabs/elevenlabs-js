import * as core from '../../core';
import { SectionSource, sectionSource } from './SectionSource';

export interface SongSection {
  /** The name of the section. Must be between 1 and 100 characters. */
  sectionName: string;
  /** The styles and musical directions that should be present in this section. Use English language for best result. */
  positiveLocalStyles: string[];
  /** The styles and musical directions that should not be present in this section. Use English language for best result. */
  negativeLocalStyles: string[];
  /** The duration of the section in milliseconds. Must be between 3000ms and 120000ms. */
  durationMs: number;
  /** The lyrics of the section. Max 30 lines per section and max 200 characters per line. */
  lines: string[];
  /** Optional source to extract the section from. Used for inpainting. */
  sourceFrom?: SectionSource;
}
/**
 * zurg schema for the SongSection model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const songSection: core.serialization.Schema<any, SongSection> = core.serialization.object({
  sectionName: core.serialization.property('section_name', core.serialization.string()),
  positiveLocalStyles: core.serialization.property(
    'positive_local_styles',
    core.serialization.list(core.serialization.string()),
  ),
  negativeLocalStyles: core.serialization.property(
    'negative_local_styles',
    core.serialization.list(core.serialization.string()),
  ),
  durationMs: core.serialization.property('duration_ms', core.serialization.number()),
  lines: core.serialization.list(core.serialization.string()),
  sourceFrom: core.serialization.property(
    'source_from',
    core.serialization.lazy(() => sectionSource).optional(),
  ),
});
export const songSectionResponse = songSection;
export const songSectionRequest = songSection;
