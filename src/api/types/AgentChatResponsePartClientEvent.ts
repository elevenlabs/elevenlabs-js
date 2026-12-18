import * as core from '../../core';
import {
  AgentChatResponsePartClientEventData,
  agentChatResponsePartClientEventData,
} from './AgentChatResponsePartClientEventData';

export interface AgentChatResponsePartClientEvent {
  textResponsePart: AgentChatResponsePartClientEventData;
}
/**
 * zurg schema for the AgentChatResponsePartClientEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentChatResponsePartClientEvent: core.serialization.Schema<
  any,
  AgentChatResponsePartClientEvent
> = core.serialization.object({
  textResponsePart: core.serialization.property(
    'text_response_part',
    core.serialization.lazy(() => agentChatResponsePartClientEventData),
  ),
});
export const agentChatResponsePartClientEventResponse = agentChatResponsePartClientEvent;
export const agentChatResponsePartClientEventRequest = agentChatResponsePartClientEvent;
