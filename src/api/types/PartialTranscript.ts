import * as core from '../../core';
import {
  PartialTranscriptMessageType,
  partialTranscriptMessageType,
} from './PartialTranscriptMessageType';
import {
  PartialTranscriptWordsItem,
  partialTranscriptWordsItem,
} from './PartialTranscriptWordsItem';

export interface PartialTranscript {
  messageType?: PartialTranscriptMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
  /** Probability that the speaker has finished their turn. Only sent for models that predict turns. */
  turnProbability?: number;
  /** The language of the speech so far in the current turn. Only present when include_language_detection is true, and then always present: null until the text is long enough to tell and the same language has been seen on consecutive partials. The committed transcript's language_code is authoritative. */
  languageCode?: string;
  /** Draft words with speaker IDs when diarize is enabled. Speaker IDs and timestamps may change as more audio is received. */
  words?: PartialTranscriptWordsItem[];
}
/**
 * zurg schema for the PartialTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const partialTranscript: core.serialization.Schema<any, PartialTranscript> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => partialTranscriptMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    text: core.serialization.string(),
    turnProbability: core.serialization.property(
      'turn_probability',
      core.serialization.number().optional(),
    ),
    languageCode: core.serialization.property(
      'language_code',
      core.serialization.string().optional(),
    ),
    words: core.serialization
      .list(core.serialization.lazy(() => partialTranscriptWordsItem))
      .optional(),
  });
export const partialTranscriptResponse = partialTranscript;
export const partialTranscriptRequest = partialTranscript;
