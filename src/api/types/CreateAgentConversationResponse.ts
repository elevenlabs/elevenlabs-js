import * as core from '../../core';

export interface CreateAgentConversationResponse {
  conversationId: string;
}
/**
 * zurg schema for the CreateAgentConversationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentConversationResponse: core.serialization.Schema<
  any,
  CreateAgentConversationResponse
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
});
export const createAgentConversationResponseResponse = createAgentConversationResponse;
export const createAgentConversationResponseRequest = createAgentConversationResponse;
