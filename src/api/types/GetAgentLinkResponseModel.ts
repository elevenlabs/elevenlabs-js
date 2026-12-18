import * as core from '../../core';
import {
  ConversationTokenResponseModel,
  conversationTokenResponseModel,
} from './ConversationTokenResponseModel';

export interface GetAgentLinkResponseModel {
  /** The ID of the agent */
  agentId: string;
  /** The token data for the agent */
  token?: ConversationTokenResponseModel;
}
/**
 * zurg schema for the GetAgentLinkResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentLinkResponseModel: core.serialization.Schema<any, GetAgentLinkResponseModel> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    token: core.serialization.lazy(() => conversationTokenResponseModel).optional(),
  });
export const getAgentLinkResponseModelResponse = getAgentLinkResponseModel;
export const getAgentLinkResponseModelRequest = getAgentLinkResponseModel;
