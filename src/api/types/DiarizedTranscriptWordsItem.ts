import * as core from '../../core';
import {
  DiarizedTranscriptWordsItemType,
  diarizedTranscriptWordsItemType,
} from './DiarizedTranscriptWordsItemType';
import {
  DiarizedTranscriptWordsItemCharactersItem,
  diarizedTranscriptWordsItemCharactersItem,
} from './DiarizedTranscriptWordsItemCharactersItem';

/**
 * Word-level detail of the transcription with timing information.
 */
export interface DiarizedTranscriptWordsItem {
  /** The word or sound that was transcribed. */
  text: string;
  /** The start time of the word or sound in seconds. */
  start?: number;
  /** The end time of the word or sound in seconds. */
  end?: number;
  /** The type of the word or sound. 'audio_event' is used for non-word sounds like laughter or footsteps. */
  type: DiarizedTranscriptWordsItemType;
  /** Unique identifier for the speaker of this word. */
  speakerId?: string;
  /** The log of the probability with which this word was predicted. Logprobs are in range [-infinity, 0], higher logprobs indicate a higher confidence the model has in its predictions. */
  logprob: number;
  /** The characters that make up the word and their timing information. */
  characters?: DiarizedTranscriptWordsItemCharactersItem[];
  /** The channel this word was spoken on (for multichannel audio). Null for single-channel transcriptions. */
  channelIndex?: number;
}
/**
 * zurg schema for the DiarizedTranscriptWordsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const diarizedTranscriptWordsItem: core.serialization.Schema<
  any,
  DiarizedTranscriptWordsItem
> = core.serialization.object({
  text: core.serialization.string(),
  start: core.serialization.number().optional(),
  end: core.serialization.number().optional(),
  type: core.serialization.lazy(() => diarizedTranscriptWordsItemType),
  speakerId: core.serialization.property('speaker_id', core.serialization.string().optional()),
  logprob: core.serialization.number(),
  characters: core.serialization
    .list(core.serialization.lazy(() => diarizedTranscriptWordsItemCharactersItem))
    .optional(),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
});
export const diarizedTranscriptWordsItemResponse = diarizedTranscriptWordsItem;
export const diarizedTranscriptWordsItemRequest = diarizedTranscriptWordsItem;
