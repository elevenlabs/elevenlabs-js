import * as core from '../../core';

export interface ConversationHistoryTranscriptToolCallClientDetails {
  parameters: string;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallClientDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallClientDetails: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallClientDetails
> = core.serialization.object({
  parameters: core.serialization.string(),
});
export const conversationHistoryTranscriptToolCallClientDetailsResponse =
  conversationHistoryTranscriptToolCallClientDetails;
export const conversationHistoryTranscriptToolCallClientDetailsRequest =
  conversationHistoryTranscriptToolCallClientDetails;
