import * as core from '../../core';
import {
  DiarizedTranscriptMessageType,
  diarizedTranscriptMessageType,
} from './DiarizedTranscriptMessageType';
import {
  DiarizedTranscriptWordsItem,
  diarizedTranscriptWordsItem,
} from './DiarizedTranscriptWordsItem';

/**
 * With diarize, a committed transcript's words with their final speakers, sent after
its committed_transcript (which never waits for them), in commit order.
 */
export interface DiarizedTranscript {
  messageType?: DiarizedTranscriptMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  /** The segment_index of the committed_transcript the words are of. */
  segmentIndex: number;
  /** The committed transcript text the words are of. */
  text: string;
  /** The words, as in batch diarization, each with its speaker_id, null where the speaker could not be identified. */
  words: DiarizedTranscriptWordsItem[];
}
/**
 * zurg schema for the DiarizedTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const diarizedTranscript: core.serialization.Schema<any, DiarizedTranscript> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => diarizedTranscriptMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    segmentIndex: core.serialization.property('segment_index', core.serialization.number()),
    text: core.serialization.string(),
    words: core.serialization.list(core.serialization.lazy(() => diarizedTranscriptWordsItem)),
  });
export const diarizedTranscriptResponse = diarizedTranscript;
export const diarizedTranscriptRequest = diarizedTranscript;
