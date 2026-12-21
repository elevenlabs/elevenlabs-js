import * as core from '../../core';
import {
  SegmentedJsonExportOptionsFormat,
  segmentedJsonExportOptionsFormat,
} from './SegmentedJsonExportOptionsFormat';

export interface SegmentedJsonExportOptions {
  includeSpeakers?: boolean;
  includeTimestamps?: boolean;
  format: 'segmented_json';
  segmentOnSilenceLongerThanS?: number;
  maxSegmentDurationS?: number;
  maxSegmentChars?: number;
}
/**
 * zurg schema for the SegmentedJsonExportOptions model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentedJsonExportOptions: core.serialization.Schema<
  any,
  SegmentedJsonExportOptions
> = core.serialization.object({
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
}) as unknown as core.serialization.Schema<any, SegmentedJsonExportOptions>;
export const segmentedJsonExportOptionsResponse = segmentedJsonExportOptions;
export const segmentedJsonExportOptionsRequest = segmentedJsonExportOptions;
