import * as core from '../../core';
import {
  DubbingTargetTranscriptSegment,
  dubbingTargetTranscriptSegment,
} from './DubbingTargetTranscriptSegment';

/**
 * The result of a bulk target edit: the updated segments and the new revision.
 */
export interface DubbingBulkTargetSegmentUpdateResponse {
  /** The edited target segments in their updated state. */
  segments: DubbingTargetTranscriptSegment[];
  /** The target's revision after the edits. */
  revision: number;
}
/**
 * zurg schema for the DubbingBulkTargetSegmentUpdateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingBulkTargetSegmentUpdateResponse: core.serialization.Schema<
  any,
  DubbingBulkTargetSegmentUpdateResponse
> = core.serialization.object({
  segments: core.serialization.list(core.serialization.lazy(() => dubbingTargetTranscriptSegment)),
  revision: core.serialization.number(),
});
export const dubbingBulkTargetSegmentUpdateResponseResponse =
  dubbingBulkTargetSegmentUpdateResponse;
export const dubbingBulkTargetSegmentUpdateResponseRequest = dubbingBulkTargetSegmentUpdateResponse;
