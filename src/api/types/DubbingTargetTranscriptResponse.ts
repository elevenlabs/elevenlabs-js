import * as core from '../../core';
import {
  DubbingTargetTranscriptSegment,
  dubbingTargetTranscriptSegment,
} from './DubbingTargetTranscriptSegment';

export interface DubbingTargetTranscriptResponse {
  /** BCP-47 language tag of the source transcript. */
  sourceLanguage?: string;
  /** BCP-47 language tag this target is translated into. */
  targetLanguage: string;
  /** The target segments, in playback order. */
  segments: DubbingTargetTranscriptSegment[];
  /** The target's revision at read time. */
  revision: number;
}
/**
 * zurg schema for the DubbingTargetTranscriptResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTargetTranscriptResponse: core.serialization.Schema<
  any,
  DubbingTargetTranscriptResponse
> = core.serialization.object({
  sourceLanguage: core.serialization.property(
    'source_language',
    core.serialization.string().optional(),
  ),
  targetLanguage: core.serialization.property('target_language', core.serialization.string()),
  segments: core.serialization.list(core.serialization.lazy(() => dubbingTargetTranscriptSegment)),
  revision: core.serialization.number(),
});
export const dubbingTargetTranscriptResponseResponse = dubbingTargetTranscriptResponse;
export const dubbingTargetTranscriptResponseRequest = dubbingTargetTranscriptResponse;
