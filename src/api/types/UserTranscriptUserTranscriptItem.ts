import * as core from '../../core';

export interface UserTranscriptUserTranscriptItem {
  role: string;
  content: string;
}
/**
 * zurg schema for the UserTranscriptUserTranscriptItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userTranscriptUserTranscriptItem: core.serialization.Schema<
  any,
  UserTranscriptUserTranscriptItem
> = core.serialization.object({
  role: core.serialization.string(),
  content: core.serialization.string(),
});
export const userTranscriptUserTranscriptItemResponse = userTranscriptUserTranscriptItem;
export const userTranscriptUserTranscriptItemRequest = userTranscriptUserTranscriptItem;
