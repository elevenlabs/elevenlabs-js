import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentedJsonExportOptionsRequest,
  segmentedJsonExportOptionsResponse,
} from '../../api/types/SegmentedJsonExportOptions';
import type { SegmentedJsonExportOptionsFormat } from './SegmentedJsonExportOptionsFormat';

export const SegmentedJsonExportOptions: core.serialization.Schema<
  SegmentedJsonExportOptions.Raw,
  ElevenLabs.SegmentedJsonExportOptions
> = segmentedJsonExportOptionsResponse as unknown as core.serialization.Schema<
  SegmentedJsonExportOptions.Raw,
  ElevenLabs.SegmentedJsonExportOptions
>;

export declare namespace SegmentedJsonExportOptions {
  export interface Raw {
    include_speakers?: boolean | null;
    include_timestamps?: boolean | null;
    format: SegmentedJsonExportOptionsFormat.Raw;
    segment_on_silence_longer_than_s?: number | null;
    max_segment_duration_s?: number | null;
    max_segment_chars?: number | null;
  }
}
