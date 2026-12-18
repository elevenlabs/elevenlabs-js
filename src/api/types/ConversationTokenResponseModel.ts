import * as core from '../../core';
import { ConversationTokenPurpose, conversationTokenPurpose } from './ConversationTokenPurpose';

export interface ConversationTokenResponseModel {
  /** The ID of the agent */
  agentId: string;
  /** The token for the agent */
  conversationToken: string;
  /** The expiration time of the token in unix seconds */
  expirationTimeUnixSecs?: number;
  /** The ID of the conversation */
  conversationId?: string;
  purpose: ConversationTokenPurpose;
  /** The user ID of the entity who requested the token */
  tokenRequesterUserId?: string;
}
/**
 * zurg schema for the ConversationTokenResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationTokenResponseModel: core.serialization.Schema<
  any,
  ConversationTokenResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  conversationToken: core.serialization.property('conversation_token', core.serialization.string()),
  expirationTimeUnixSecs: core.serialization.property(
    'expiration_time_unix_secs',
    core.serialization.number().optional(),
  ),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
  purpose: core.serialization.lazy(() => conversationTokenPurpose),
  tokenRequesterUserId: core.serialization.property(
    'token_requester_user_id',
    core.serialization.string().optional(),
  ),
});
export const conversationTokenResponseModelResponse = conversationTokenResponseModel;
export const conversationTokenResponseModelRequest = conversationTokenResponseModel;
