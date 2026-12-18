import * as core from '../../core';
import {
  AgentChatResponsePartTextResponsePartType,
  agentChatResponsePartTextResponsePartType,
} from './AgentChatResponsePartTextResponsePartType';

export interface AgentChatResponsePartTextResponsePart {
  text: string;
  type: AgentChatResponsePartTextResponsePartType;
  eventId: number;
  responseId: string;
}
/**
 * zurg schema for the AgentChatResponsePartTextResponsePart model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentChatResponsePartTextResponsePart: core.serialization.Schema<
  any,
  AgentChatResponsePartTextResponsePart
> = core.serialization.object({
  text: core.serialization.string(),
  type: core.serialization.lazy(() => agentChatResponsePartTextResponsePartType),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  responseId: core.serialization.property('response_id', core.serialization.string()),
});
export const agentChatResponsePartTextResponsePartResponse = agentChatResponsePartTextResponsePart;
export const agentChatResponsePartTextResponsePartRequest = agentChatResponsePartTextResponsePart;
