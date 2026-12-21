import * as core from '../../core';

export interface SegmentDubResponse {
  version: number;
}
/**
 * zurg schema for the SegmentDubResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentDubResponse: core.serialization.Schema<any, SegmentDubResponse> =
  core.serialization.object({
    version: core.serialization.number(),
  });
export const segmentDubResponseResponse = segmentDubResponse;
export const segmentDubResponseRequest = segmentDubResponse;
