import * as core from '../../core';
import { SentimentAggregate, sentimentAggregate } from './SentimentAggregate';
import { FrustratedConversationRef, frustratedConversationRef } from './FrustratedConversationRef';

export interface ConversationUserResponseModel {
  userId: string;
  lastContactUnixSecs: number;
  firstContactUnixSecs: number;
  conversationCount: number;
  lastContactAgentId?: string;
  lastContactConversationId: string;
  lastContactAgentName?: string;
  sentiment: SentimentAggregate;
  mostFrustratedConversations?: FrustratedConversationRef[];
}
/**
 * zurg schema for the ConversationUserResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationUserResponseModel: core.serialization.Schema<
  any,
  ConversationUserResponseModel
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  lastContactUnixSecs: core.serialization.property(
    'last_contact_unix_secs',
    core.serialization.number(),
  ),
  firstContactUnixSecs: core.serialization.property(
    'first_contact_unix_secs',
    core.serialization.number(),
  ),
  conversationCount: core.serialization.property('conversation_count', core.serialization.number()),
  lastContactAgentId: core.serialization.property(
    'last_contact_agent_id',
    core.serialization.string().optional(),
  ),
  lastContactConversationId: core.serialization.property(
    'last_contact_conversation_id',
    core.serialization.string(),
  ),
  lastContactAgentName: core.serialization.property(
    'last_contact_agent_name',
    core.serialization.string().optional(),
  ),
  sentiment: core.serialization.lazy(() => sentimentAggregate),
  mostFrustratedConversations: core.serialization.property(
    'most_frustrated_conversations',
    core.serialization.list(core.serialization.lazy(() => frustratedConversationRef)).optional(),
  ),
});
export const conversationUserResponseModelResponse = conversationUserResponseModel;
export const conversationUserResponseModelRequest = conversationUserResponseModel;
