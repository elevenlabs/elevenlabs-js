import * as core from '../../core';

/**
 * One segment of a target transcript: a source segment plus its translation.
 */
export interface DubbingTargetTranscriptSegment {
  /** Stable identifier of the segment (from the source). */
  id: string;
  /** Identifier of the segment's speaker. */
  speakerId: string;
  /** Start time of the segment, in seconds. */
  startS: number;
  /** End time of the segment, in seconds. */
  endS: number;
  /** The source-language text of the segment. */
  sourceText: string;
  /** The translated text, or null if not translated yet (needs translation). */
  translation?: string;
}
/**
 * zurg schema for the DubbingTargetTranscriptSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTargetTranscriptSegment: core.serialization.Schema<
  any,
  DubbingTargetTranscriptSegment
> = core.serialization.object({
  id: core.serialization.string(),
  speakerId: core.serialization.property('speaker_id', core.serialization.string()),
  startS: core.serialization.property('start_s', core.serialization.number()),
  endS: core.serialization.property('end_s', core.serialization.number()),
  sourceText: core.serialization.property('source_text', core.serialization.string()),
  translation: core.serialization.string().optional(),
});
export const dubbingTargetTranscriptSegmentResponse = dubbingTargetTranscriptSegment;
export const dubbingTargetTranscriptSegmentRequest = dubbingTargetTranscriptSegment;
