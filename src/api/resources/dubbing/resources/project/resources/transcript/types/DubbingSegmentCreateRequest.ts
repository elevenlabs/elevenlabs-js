import * as core from '../../../../../../../../core';

/**
 * A new source segment; its ID and word-level alignment are assigned by the server.
 */
export interface DubbingSegmentCreateRequest {
  /** The text of the new segment. */
  text: string;
  /** Identifier of the segment's speaker. */
  speakerId: string;
  /** Start time of the segment, in seconds. */
  startS: number;
  /** End time of the segment, in seconds. */
  endS: number;
}
/**
 * zurg schema for the DubbingSegmentCreateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingSegmentCreateRequest: core.serialization.Schema<
  any,
  DubbingSegmentCreateRequest
> = core.serialization.object({
  text: core.serialization.string(),
  speakerId: core.serialization.property('speaker_id', core.serialization.string()),
  startS: core.serialization.property('start_s', core.serialization.number()),
  endS: core.serialization.property('end_s', core.serialization.number()),
});
export const dubbingSegmentCreateRequestResponse = dubbingSegmentCreateRequest;
export const dubbingSegmentCreateRequestRequest = dubbingSegmentCreateRequest;
