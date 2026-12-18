import * as core from '../../core';
import { AgentChatResponsePartType, agentChatResponsePartType } from './AgentChatResponsePartType';

export interface AgentReasoningResponsePartClientEventData {
  text: string;
  type: AgentChatResponsePartType;
  eventId: number;
}
/**
 * zurg schema for the AgentReasoningResponsePartClientEventData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentReasoningResponsePartClientEventData: core.serialization.Schema<
  any,
  AgentReasoningResponsePartClientEventData
> = core.serialization.object({
  text: core.serialization.string(),
  type: core.serialization.lazy(() => agentChatResponsePartType),
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const agentReasoningResponsePartClientEventDataResponse =
  agentReasoningResponsePartClientEventData;
export const agentReasoningResponsePartClientEventDataRequest =
  agentReasoningResponsePartClientEventData;
