import * as core from '../../core';
import {
  ConversationAgentResponseAgentResponseEventResponseType,
  conversationAgentResponseAgentResponseEventResponseType,
} from './ConversationAgentResponseAgentResponseEventResponseType';
import {
  ConversationAgentResponseAgentResponseEventAttachmentsItem,
  conversationAgentResponseAgentResponseEventAttachmentsItem,
} from './ConversationAgentResponseAgentResponseEventAttachmentsItem';

export interface ConversationAgentResponseAgentResponseEvent {
  agentResponse: string;
  eventId: number;
  responseId: string;
  inResponseToIds?: string[];
  responseType?: ConversationAgentResponseAgentResponseEventResponseType;
  attachments?: ConversationAgentResponseAgentResponseEventAttachmentsItem[];
}
/**
 * zurg schema for the ConversationAgentResponseAgentResponseEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationAgentResponseAgentResponseEvent: core.serialization.Schema<
  any,
  ConversationAgentResponseAgentResponseEvent
> = core.serialization.object({
  agentResponse: core.serialization.property('agent_response', core.serialization.string()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  responseId: core.serialization.property('response_id', core.serialization.string()),
  inResponseToIds: core.serialization.property(
    'in_response_to_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  responseType: core.serialization.property(
    'response_type',
    core.serialization
      .lazy(() => conversationAgentResponseAgentResponseEventResponseType)
      .optional(),
  ),
  attachments: core.serialization
    .list(core.serialization.lazy(() => conversationAgentResponseAgentResponseEventAttachmentsItem))
    .optional(),
});
export const conversationAgentResponseAgentResponseEventResponse =
  conversationAgentResponseAgentResponseEvent;
export const conversationAgentResponseAgentResponseEventRequest =
  conversationAgentResponseAgentResponseEvent;
