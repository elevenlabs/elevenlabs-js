import * as core from '../../core';

export interface DiarizedTranscriptWordsItemCharactersItem {
  /** The character that was transcribed. */
  text: string;
  /** The start time of the character in seconds. */
  start?: number;
  /** The end time of the character in seconds. */
  end?: number;
}
/**
 * zurg schema for the DiarizedTranscriptWordsItemCharactersItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const diarizedTranscriptWordsItemCharactersItem: core.serialization.Schema<
  any,
  DiarizedTranscriptWordsItemCharactersItem
> = core.serialization.object({
  text: core.serialization.string(),
  start: core.serialization.number().optional(),
  end: core.serialization.number().optional(),
});
export const diarizedTranscriptWordsItemCharactersItemResponse =
  diarizedTranscriptWordsItemCharactersItem;
export const diarizedTranscriptWordsItemCharactersItemRequest =
  diarizedTranscriptWordsItemCharactersItem;
