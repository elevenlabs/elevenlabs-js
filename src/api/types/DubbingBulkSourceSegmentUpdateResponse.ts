import * as core from '../../core';
import { DubbingTranscriptSegment, dubbingTranscriptSegment } from './DubbingTranscriptSegment';

/**
 * The result of a bulk source edit: the updated segments and the new revision.
 */
export interface DubbingBulkSourceSegmentUpdateResponse {
  /** The edited segments in their updated state. */
  segments: DubbingTranscriptSegment[];
  /** The project's source-transcript revision after the edits. */
  revision: number;
}
/**
 * zurg schema for the DubbingBulkSourceSegmentUpdateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingBulkSourceSegmentUpdateResponse: core.serialization.Schema<
  any,
  DubbingBulkSourceSegmentUpdateResponse
> = core.serialization.object({
  segments: core.serialization.list(core.serialization.lazy(() => dubbingTranscriptSegment)),
  revision: core.serialization.number(),
});
export const dubbingBulkSourceSegmentUpdateResponseResponse =
  dubbingBulkSourceSegmentUpdateResponse;
export const dubbingBulkSourceSegmentUpdateResponseRequest = dubbingBulkSourceSegmentUpdateResponse;
