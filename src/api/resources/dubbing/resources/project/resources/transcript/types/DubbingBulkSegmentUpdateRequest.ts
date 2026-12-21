import * as core from '../../../../../../../../core';
import {
  DubbingSegmentUpdateRequest,
  dubbingSegmentUpdateRequest,
} from '../../../../../../../types/DubbingSegmentUpdateRequest';

/**
 * Edit several source segments at once, applied atomically (all succeed or none do).
 */
export interface DubbingBulkSegmentUpdateRequest {
  /** Map of segment ID to the partial update to apply to that segment. At least one entry and at most 500. */
  segments: Record<string, DubbingSegmentUpdateRequest>;
}
/**
 * zurg schema for the DubbingBulkSegmentUpdateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingBulkSegmentUpdateRequest: core.serialization.Schema<
  any,
  DubbingBulkSegmentUpdateRequest
> = core.serialization.object({
  segments: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => dubbingSegmentUpdateRequest),
  ),
});
export const dubbingBulkSegmentUpdateRequestResponse = dubbingBulkSegmentUpdateRequest;
export const dubbingBulkSegmentUpdateRequestRequest = dubbingBulkSegmentUpdateRequest;
