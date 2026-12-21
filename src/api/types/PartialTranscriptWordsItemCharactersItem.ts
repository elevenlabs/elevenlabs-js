import * as core from '../../core';

export interface PartialTranscriptWordsItemCharactersItem {
  /** The character that was transcribed. */
  text: string;
  /** The start time of the character in seconds. */
  start?: number;
  /** The end time of the character in seconds. */
  end?: number;
}
/**
 * zurg schema for the PartialTranscriptWordsItemCharactersItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const partialTranscriptWordsItemCharactersItem: core.serialization.Schema<
  any,
  PartialTranscriptWordsItemCharactersItem
> = core.serialization.object({
  text: core.serialization.string(),
  start: core.serialization.number().optional(),
  end: core.serialization.number().optional(),
});
export const partialTranscriptWordsItemCharactersItemResponse =
  partialTranscriptWordsItemCharactersItem;
export const partialTranscriptWordsItemCharactersItemRequest =
  partialTranscriptWordsItemCharactersItem;
