import * as core from '../../core';

export interface SegmentTranscriptionResponse {
  version: number;
}
/**
 * zurg schema for the SegmentTranscriptionResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentTranscriptionResponse: core.serialization.Schema<
  any,
  SegmentTranscriptionResponse
> = core.serialization.object({
  version: core.serialization.number(),
});
export const segmentTranscriptionResponseResponse = segmentTranscriptionResponse;
export const segmentTranscriptionResponseRequest = segmentTranscriptionResponse;
