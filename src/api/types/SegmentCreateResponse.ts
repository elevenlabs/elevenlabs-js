import * as core from '../../core';

export interface SegmentCreateResponse {
  version: number;
  newSegment: string;
}
/**
 * zurg schema for the SegmentCreateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentCreateResponse: core.serialization.Schema<any, SegmentCreateResponse> =
  core.serialization.object({
    version: core.serialization.number(),
    newSegment: core.serialization.property('new_segment', core.serialization.string()),
  });
export const segmentCreateResponseResponse = segmentCreateResponse;
export const segmentCreateResponseRequest = segmentCreateResponse;
