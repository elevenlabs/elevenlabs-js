import * as core from '../../core';

/**
 * One segment of a source transcript.
 */
export interface DubbingTranscriptSegment {
  /** Stable identifier of the segment, used to address it in edit requests. */
  id: string;
  /** The transcribed text of the segment. */
  text: string;
  /** Identifier of the segment's speaker. */
  speakerId: string;
  /** Start time of the segment, in seconds. */
  startS: number;
  /** End time of the segment, in seconds. */
  endS: number;
  /** The caller-supplied external ID for this segment, if one was provided. */
  externalId?: string;
}
/**
 * zurg schema for the DubbingTranscriptSegment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptSegment: core.serialization.Schema<any, DubbingTranscriptSegment> =
  core.serialization.object({
    id: core.serialization.string(),
    text: core.serialization.string(),
    speakerId: core.serialization.property('speaker_id', core.serialization.string()),
    startS: core.serialization.property('start_s', core.serialization.number()),
    endS: core.serialization.property('end_s', core.serialization.number()),
    externalId: core.serialization.property('external_id', core.serialization.string().optional()),
  });
export const dubbingTranscriptSegmentResponse = dubbingTranscriptSegment;
export const dubbingTranscriptSegmentRequest = dubbingTranscriptSegment;
