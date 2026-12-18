import * as core from '../../core';
import {
  DubbingCommittedTranscriptMessageType,
  dubbingCommittedTranscriptMessageType,
} from './DubbingCommittedTranscriptMessageType';

export interface DubbingCommittedTranscript {
  messageType: 'committed_transcript';
  text: string;
  segmentId: string;
  startS: number;
  endS: number;
  speakerId: string;
}
/**
 * zurg schema for the DubbingCommittedTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingCommittedTranscript: core.serialization.Schema<
  any,
  DubbingCommittedTranscript
> = core.serialization.object({
  text: core.serialization.string(),
  segmentId: core.serialization.property('segment_id', core.serialization.string()),
  startS: core.serialization.property('start_s', core.serialization.number()),
  endS: core.serialization.property('end_s', core.serialization.number()),
  speakerId: core.serialization.property('speaker_id', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, DubbingCommittedTranscript>;
export const dubbingCommittedTranscriptResponse = dubbingCommittedTranscript;
export const dubbingCommittedTranscriptRequest = dubbingCommittedTranscript;
