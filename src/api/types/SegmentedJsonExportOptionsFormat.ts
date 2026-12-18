import * as core from '../../core';

export const SegmentedJsonExportOptionsFormat = {
  SegmentedJson: 'segmented_json',
} as const;

export type SegmentedJsonExportOptionsFormat =
  (typeof SegmentedJsonExportOptionsFormat)[keyof typeof SegmentedJsonExportOptionsFormat];

export const segmentedJsonExportOptionsFormat: core.serialization.Schema<
  any,
  SegmentedJsonExportOptionsFormat
> = core.serialization.stringLiteral('segmented_json');
