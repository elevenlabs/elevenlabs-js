import * as core from '../../core';

export interface SegmentCreatePayload {
  startTime: number;
  endTime: number;
  text?: string;
  translations?: Record<string, string>;
}
/**
 * zurg schema for the SegmentCreatePayload model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentCreatePayload: core.serialization.Schema<any, SegmentCreatePayload> =
  core.serialization.object({
    startTime: core.serialization.property('start_time', core.serialization.number()),
    endTime: core.serialization.property('end_time', core.serialization.number()),
    text: core.serialization.string().optional(),
    translations: core.serialization
      .record(core.serialization.string(), core.serialization.string())
      .optional(),
  });
export const segmentCreatePayloadResponse = segmentCreatePayload;
export const segmentCreatePayloadRequest = segmentCreatePayload;
