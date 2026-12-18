import * as core from '../../core';
import { DubbingTranscriptSegment, dubbingTranscriptSegment } from './DubbingTranscriptSegment';

/**
 * The result of a source-segment add or edit: the segment and the new revision.
 */
export interface DubbingSourceSegmentUpdateResponse {
  /** One segment of a source transcript. */
  segment: DubbingTranscriptSegment;
  /** The project's source-transcript revision after this edit. */
  revision: number;
}
/**
 * zurg schema for the DubbingSourceSegmentUpdateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingSourceSegmentUpdateResponse: core.serialization.Schema<
  any,
  DubbingSourceSegmentUpdateResponse
> = core.serialization.object({
  segment: core.serialization.lazy(() => dubbingTranscriptSegment),
  revision: core.serialization.number(),
});
export const dubbingSourceSegmentUpdateResponseResponse = dubbingSourceSegmentUpdateResponse;
export const dubbingSourceSegmentUpdateResponseRequest = dubbingSourceSegmentUpdateResponse;
