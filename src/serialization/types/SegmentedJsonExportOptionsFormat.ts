import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { segmentedJsonExportOptionsFormat } from '../../api/types/SegmentedJsonExportOptionsFormat';

export const SegmentedJsonExportOptionsFormat: core.serialization.Schema<
  SegmentedJsonExportOptionsFormat.Raw,
  ElevenLabs.SegmentedJsonExportOptionsFormat
> = segmentedJsonExportOptionsFormat;

export declare namespace SegmentedJsonExportOptionsFormat {
  export type Raw = 'segmented_json';
}
