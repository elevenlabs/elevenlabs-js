import * as core from '../../core';
import {
  AgentToolResponseClientEventData,
  agentToolResponseClientEventData,
} from './AgentToolResponseClientEventData';

export interface AgentToolResponseStreamedEvent {
  agentToolResponse: AgentToolResponseClientEventData;
}
/**
 * zurg schema for the AgentToolResponseStreamedEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponseStreamedEvent: core.serialization.Schema<
  any,
  AgentToolResponseStreamedEvent
> = core.serialization.object({
  agentToolResponse: core.serialization.property(
    'agent_tool_response',
    core.serialization.lazy(() => agentToolResponseClientEventData),
  ),
});
export const agentToolResponseStreamedEventResponse = agentToolResponseStreamedEvent;
export const agentToolResponseStreamedEventRequest = agentToolResponseStreamedEvent;
