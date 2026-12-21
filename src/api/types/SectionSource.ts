import * as core from '../../core';
import { TimeRange, timeRange } from './TimeRange';

export interface SectionSource {
  /** The ID of the song to source the section from. You can find the song ID in the response headers when you generate a song. */
  songId: string;
  range: TimeRange;
  /** The ranges to exclude from the 'range'. */
  negativeRanges?: TimeRange[];
}
/**
 * zurg schema for the SectionSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sectionSource: core.serialization.Schema<any, SectionSource> =
  core.serialization.object({
    songId: core.serialization.property('song_id', core.serialization.string()),
    range: core.serialization.lazy(() => timeRange),
    negativeRanges: core.serialization.property(
      'negative_ranges',
      core.serialization.list(core.serialization.lazy(() => timeRange)).optional(),
    ),
  });
export const sectionSourceResponse = sectionSource;
export const sectionSourceRequest = sectionSource;
