import * as core from '../../core';

/**
 * A partial update to a source segment; omitted fields are left unchanged.
 */
export interface DubbingSegmentUpdateRequest {
  /** New text for the segment. */
  text?: string;
  /** New speaker ID for the segment. */
  speakerId?: string;
  /** New start time, in seconds. */
  startS?: number;
  /** New end time, in seconds. */
  endS?: number;
}
/**
 * zurg schema for the DubbingSegmentUpdateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingSegmentUpdateRequest: core.serialization.Schema<
  any,
  DubbingSegmentUpdateRequest
> = core.serialization.object({
  text: core.serialization.string().optional(),
  speakerId: core.serialization.property('speaker_id', core.serialization.string().optional()),
  startS: core.serialization.property('start_s', core.serialization.number().optional()),
  endS: core.serialization.property('end_s', core.serialization.number().optional()),
});
export const dubbingSegmentUpdateRequestResponse = dubbingSegmentUpdateRequest;
export const dubbingSegmentUpdateRequestRequest = dubbingSegmentUpdateRequest;
