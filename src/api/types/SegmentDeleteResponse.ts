import * as core from '../../core';

export interface SegmentDeleteResponse {
  version: number;
}
/**
 * zurg schema for the SegmentDeleteResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentDeleteResponse: core.serialization.Schema<any, SegmentDeleteResponse> =
  core.serialization.object({
    version: core.serialization.number(),
  });
export const segmentDeleteResponseResponse = segmentDeleteResponse;
export const segmentDeleteResponseRequest = segmentDeleteResponse;
