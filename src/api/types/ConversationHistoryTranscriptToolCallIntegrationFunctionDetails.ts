import * as core from '../../core';

export interface ConversationHistoryTranscriptToolCallIntegrationFunctionDetails {
  resolvedParameters: Record<string, string>;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallIntegrationFunctionDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallIntegrationFunctionDetails: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallIntegrationFunctionDetails
> = core.serialization.object({
  resolvedParameters: core.serialization.property(
    'resolved_parameters',
    core.serialization.record(core.serialization.string(), core.serialization.string()),
  ),
});
export const conversationHistoryTranscriptToolCallIntegrationFunctionDetailsResponse =
  conversationHistoryTranscriptToolCallIntegrationFunctionDetails;
export const conversationHistoryTranscriptToolCallIntegrationFunctionDetailsRequest =
  conversationHistoryTranscriptToolCallIntegrationFunctionDetails;
