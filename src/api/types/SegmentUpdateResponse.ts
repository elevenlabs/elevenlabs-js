import * as core from '../../core';

export interface SegmentUpdateResponse {
  version: number;
}
/**
 * zurg schema for the SegmentUpdateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentUpdateResponse: core.serialization.Schema<any, SegmentUpdateResponse> =
  core.serialization.object({
    version: core.serialization.number(),
  });
export const segmentUpdateResponseResponse = segmentUpdateResponse;
export const segmentUpdateResponseRequest = segmentUpdateResponse;
