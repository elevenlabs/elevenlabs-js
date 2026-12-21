import * as core from '../../core';
import { AgentChatResponsePartType, agentChatResponsePartType } from './AgentChatResponsePartType';

export interface AgentChatResponsePartClientEventData {
  text: string;
  type: AgentChatResponsePartType;
  eventId: number;
  responseId: string;
}
/**
 * zurg schema for the AgentChatResponsePartClientEventData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentChatResponsePartClientEventData: core.serialization.Schema<
  any,
  AgentChatResponsePartClientEventData
> = core.serialization.object({
  text: core.serialization.string(),
  type: core.serialization.lazy(() => agentChatResponsePartType),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  responseId: core.serialization.property('response_id', core.serialization.string()),
});
export const agentChatResponsePartClientEventDataResponse = agentChatResponsePartClientEventData;
export const agentChatResponsePartClientEventDataRequest = agentChatResponsePartClientEventData;
