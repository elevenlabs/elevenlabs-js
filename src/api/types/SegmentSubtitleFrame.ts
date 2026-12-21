import * as core from '../../core';

export interface SegmentSubtitleFrame {
  startTime: number;
  endTime: number;
  lines: string[];
}
/**
 * zurg schema for the SegmentSubtitleFrame model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentSubtitleFrame: core.serialization.Schema<any, SegmentSubtitleFrame> =
  core.serialization.object({
    startTime: core.serialization.property('start_time', core.serialization.number()),
    endTime: core.serialization.property('end_time', core.serialization.number()),
    lines: core.serialization.list(core.serialization.string()),
  });
export const segmentSubtitleFrameResponse = segmentSubtitleFrame;
export const segmentSubtitleFrameRequest = segmentSubtitleFrame;
