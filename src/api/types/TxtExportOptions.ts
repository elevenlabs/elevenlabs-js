import * as core from '../../core';
import { TxtExportOptionsFormat, txtExportOptionsFormat } from './TxtExportOptionsFormat';

export interface TxtExportOptions {
  maxCharactersPerLine?: number;
  includeSpeakers?: boolean;
  includeTimestamps?: boolean;
  format: 'txt';
  segmentOnSilenceLongerThanS?: number;
  maxSegmentDurationS?: number;
  maxSegmentChars?: number;
}
/**
 * zurg schema for the TxtExportOptions model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const txtExportOptions: core.serialization.Schema<any, TxtExportOptions> =
  core.serialization.object({
    maxCharactersPerLine: core.serialization.property(
      'max_characters_per_line',
      core.serialization.number().optional(),
    ),
    includeSpeakers: core.serialization.property(
      'include_speakers',
      core.serialization.boolean().optional(),
    ),
    includeTimestamps: core.serialization.property(
      'include_timestamps',
      core.serialization.boolean().optional(),
    ),
    segmentOnSilenceLongerThanS: core.serialization.property(
      'segment_on_silence_longer_than_s',
      core.serialization.number().optional(),
    ),
    maxSegmentDurationS: core.serialization.property(
      'max_segment_duration_s',
      core.serialization.number().optional(),
    ),
    maxSegmentChars: core.serialization.property(
      'max_segment_chars',
      core.serialization.number().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, TxtExportOptions>;
export const txtExportOptionsResponse = txtExportOptions;
export const txtExportOptionsRequest = txtExportOptions;
