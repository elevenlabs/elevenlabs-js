import * as core from '../../core';
import {
  ConversationAgentResponseAgentResponseEvent,
  conversationAgentResponseAgentResponseEvent,
} from './ConversationAgentResponseAgentResponseEvent';
import {
  ConversationAgentResponseType,
  conversationAgentResponseType,
} from './ConversationAgentResponseType';

export interface ConversationAgentResponse {
  agentResponseEvent: ConversationAgentResponseAgentResponseEvent;
  type?: ConversationAgentResponseType;
}
/**
 * zurg schema for the ConversationAgentResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationAgentResponse: core.serialization.Schema<any, ConversationAgentResponse> =
  core.serialization.object({
    agentResponseEvent: core.serialization.property(
      'agent_response_event',
      core.serialization.lazy(() => conversationAgentResponseAgentResponseEvent),
    ),
    type: core.serialization.lazy(() => conversationAgentResponseType).optional(),
  });
export const conversationAgentResponseResponse = conversationAgentResponse;
export const conversationAgentResponseRequest = conversationAgentResponse;
