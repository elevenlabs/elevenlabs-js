import * as core from '../../core';
import {
  AgentToolRequestClientEventData,
  agentToolRequestClientEventData,
} from './AgentToolRequestClientEventData';

export interface AgentToolRequestStreamedEvent {
  agentToolRequest: AgentToolRequestClientEventData;
}
/**
 * zurg schema for the AgentToolRequestStreamedEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolRequestStreamedEvent: core.serialization.Schema<
  any,
  AgentToolRequestStreamedEvent
> = core.serialization.object({
  agentToolRequest: core.serialization.property(
    'agent_tool_request',
    core.serialization.lazy(() => agentToolRequestClientEventData),
  ),
});
export const agentToolRequestStreamedEventResponse = agentToolRequestStreamedEvent;
export const agentToolRequestStreamedEventRequest = agentToolRequestStreamedEvent;
