import * as core from '../../core';
import {
  AgentReasoningResponsePartClientEventData,
  agentReasoningResponsePartClientEventData,
} from './AgentReasoningResponsePartClientEventData';

export interface AgentReasoningResponsePartClientEvent {
  reasoningResponsePart: AgentReasoningResponsePartClientEventData;
}
/**
 * zurg schema for the AgentReasoningResponsePartClientEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentReasoningResponsePartClientEvent: core.serialization.Schema<
  any,
  AgentReasoningResponsePartClientEvent
> = core.serialization.object({
  reasoningResponsePart: core.serialization.property(
    'reasoning_response_part',
    core.serialization.lazy(() => agentReasoningResponsePartClientEventData),
  ),
});
export const agentReasoningResponsePartClientEventResponse = agentReasoningResponsePartClientEvent;
export const agentReasoningResponsePartClientEventRequest = agentReasoningResponsePartClientEvent;
