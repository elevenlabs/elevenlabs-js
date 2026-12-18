import * as core from '../../core';
import {
  DubbingTargetTranscriptSegment,
  dubbingTargetTranscriptSegment,
} from './DubbingTargetTranscriptSegment';

/**
 * The result of a target-translation edit: the updated segment and the new revision.
 */
export interface DubbingTargetSegmentUpdateResponse {
  /** One segment of a target transcript: a source segment plus its translation. */
  segment: DubbingTargetTranscriptSegment;
  /** The target's revision after this edit. */
  revision: number;
}
/**
 * zurg schema for the DubbingTargetSegmentUpdateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTargetSegmentUpdateResponse: core.serialization.Schema<
  any,
  DubbingTargetSegmentUpdateResponse
> = core.serialization.object({
  segment: core.serialization.lazy(() => dubbingTargetTranscriptSegment),
  revision: core.serialization.number(),
});
export const dubbingTargetSegmentUpdateResponseResponse = dubbingTargetSegmentUpdateResponse;
export const dubbingTargetSegmentUpdateResponseRequest = dubbingTargetSegmentUpdateResponse;
