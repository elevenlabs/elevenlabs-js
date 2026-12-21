import * as core from '../../../../../../../../../../core';
import {
  DubbingTargetSegmentUpdateRequest,
  dubbingTargetSegmentUpdateRequest,
} from '../../../../../../../../../types/DubbingTargetSegmentUpdateRequest';

/**
 * Edit several target translations at once, applied atomically (all succeed or none do).
 */
export interface DubbingBulkTargetSegmentUpdateRequest {
  /** Map of segment ID to the translation edit to apply to that segment. At least one entry and at most 500. */
  segments: Record<string, DubbingTargetSegmentUpdateRequest>;
}
/**
 * zurg schema for the DubbingBulkTargetSegmentUpdateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingBulkTargetSegmentUpdateRequest: core.serialization.Schema<
  any,
  DubbingBulkTargetSegmentUpdateRequest
> = core.serialization.object({
  segments: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => dubbingTargetSegmentUpdateRequest),
  ),
});
export const dubbingBulkTargetSegmentUpdateRequestResponse = dubbingBulkTargetSegmentUpdateRequest;
export const dubbingBulkTargetSegmentUpdateRequestRequest = dubbingBulkTargetSegmentUpdateRequest;
