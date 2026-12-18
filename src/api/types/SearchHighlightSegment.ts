import * as core from '../../core';

export interface SearchHighlightSegment {
  value: string;
  isHit: boolean;
}
/**
 * zurg schema for the SearchHighlightSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const searchHighlightSegment: core.serialization.Schema<any, SearchHighlightSegment> =
  core.serialization.object({
    value: core.serialization.string(),
    isHit: core.serialization.property('is_hit', core.serialization.boolean()),
  });
export const searchHighlightSegmentResponse = searchHighlightSegment;
export const searchHighlightSegmentRequest = searchHighlightSegment;
