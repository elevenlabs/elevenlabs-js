import * as core from '../../core';
import {
  CommittedTranscriptMessageType,
  committedTranscriptMessageType,
} from './CommittedTranscriptMessageType';

export interface CommittedTranscript {
  messageType?: CommittedTranscriptMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
  /** Zero-based commit index when diarize is enabled. Matches the segment_index in the corresponding diarized_transcript. */
  segmentIndex?: number;
}
/**
 * zurg schema for the CommittedTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const committedTranscript: core.serialization.Schema<any, CommittedTranscript> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => committedTranscriptMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    text: core.serialization.string(),
    segmentIndex: core.serialization.property(
      'segment_index',
      core.serialization.number().optional(),
    ),
  });
export const committedTranscriptResponse = committedTranscript;
export const committedTranscriptRequest = committedTranscript;
