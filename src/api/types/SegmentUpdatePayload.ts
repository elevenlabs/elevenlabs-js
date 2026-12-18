import * as core from '../../core';

export interface SegmentUpdatePayload {
  startTime?: number;
  endTime?: number;
  text?: string;
}
/**
 * zurg schema for the SegmentUpdatePayload model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentUpdatePayload: core.serialization.Schema<any, SegmentUpdatePayload> =
  core.serialization.object({
    startTime: core.serialization.property('start_time', core.serialization.number().optional()),
    endTime: core.serialization.property('end_time', core.serialization.number().optional()),
    text: core.serialization.string().optional(),
  });
export const segmentUpdatePayloadResponse = segmentUpdatePayload;
export const segmentUpdatePayloadRequest = segmentUpdatePayload;
