import * as core from '../../core';

export interface CommittedTranscriptWithTimestampsWordsItemCharactersItem {
  /** The character that was transcribed. */
  text: string;
  /** The start time of the character in seconds. */
  start?: number;
  /** The end time of the character in seconds. */
  end?: number;
}
/**
 * zurg schema for the CommittedTranscriptWithTimestampsWordsItemCharactersItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const committedTranscriptWithTimestampsWordsItemCharactersItem: core.serialization.Schema<
  any,
  CommittedTranscriptWithTimestampsWordsItemCharactersItem
> = core.serialization.object({
  text: core.serialization.string(),
  start: core.serialization.number().optional(),
  end: core.serialization.number().optional(),
});
export const committedTranscriptWithTimestampsWordsItemCharactersItemResponse =
  committedTranscriptWithTimestampsWordsItemCharactersItem;
export const committedTranscriptWithTimestampsWordsItemCharactersItemRequest =
  committedTranscriptWithTimestampsWordsItemCharactersItem;
