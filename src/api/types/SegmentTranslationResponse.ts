import * as core from '../../core';

export interface SegmentTranslationResponse {
  version: number;
}
/**
 * zurg schema for the SegmentTranslationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const segmentTranslationResponse: core.serialization.Schema<
  any,
  SegmentTranslationResponse
> = core.serialization.object({
  version: core.serialization.number(),
});
export const segmentTranslationResponseResponse = segmentTranslationResponse;
export const segmentTranslationResponseRequest = segmentTranslationResponse;
