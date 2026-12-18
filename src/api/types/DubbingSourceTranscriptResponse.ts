import * as core from '../../core';
import { DubbingTranscriptSegment, dubbingTranscriptSegment } from './DubbingTranscriptSegment';

export interface DubbingSourceTranscriptResponse {
  /** BCP-47 language tag of the source transcript (null if unknown). */
  language?: string;
  /** The source segments, in playback order. */
  segments: DubbingTranscriptSegment[];
  /** The project's source-transcript revision at read time. */
  revision: number;
}
/**
 * zurg schema for the DubbingSourceTranscriptResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingSourceTranscriptResponse: core.serialization.Schema<
  any,
  DubbingSourceTranscriptResponse
> = core.serialization.object({
  language: core.serialization.string().optional(),
  segments: core.serialization.list(core.serialization.lazy(() => dubbingTranscriptSegment)),
  revision: core.serialization.number(),
});
export const dubbingSourceTranscriptResponseResponse = dubbingSourceTranscriptResponse;
export const dubbingSourceTranscriptResponseRequest = dubbingSourceTranscriptResponse;
