import * as core from '../../core';

/**
 * A partial edit to a target segment. An omitted field is left unchanged; a provided `null`
clears it (see each field for what clearing means).
 */
export interface DubbingTargetSegmentUpdateRequest {
  /** New translated text, or null to mark the segment for re-translation. */
  translation?: string;
}
/**
 * zurg schema for the DubbingTargetSegmentUpdateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTargetSegmentUpdateRequest: core.serialization.Schema<
  any,
  DubbingTargetSegmentUpdateRequest
> = core.serialization.object({
  translation: core.serialization.string().optional(),
});
export const dubbingTargetSegmentUpdateRequestResponse = dubbingTargetSegmentUpdateRequest;
export const dubbingTargetSegmentUpdateRequestRequest = dubbingTargetSegmentUpdateRequest;
