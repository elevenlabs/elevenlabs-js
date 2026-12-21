import * as core from '../../core';
import {
  AgentResponseClientEventData,
  agentResponseClientEventData,
} from './AgentResponseClientEventData';

export interface AgentResponseClientEvent {
  agentResponseEvent: AgentResponseClientEventData;
}
/**
 * zurg schema for the AgentResponseClientEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseClientEvent: core.serialization.Schema<any, AgentResponseClientEvent> =
  core.serialization.object({
    agentResponseEvent: core.serialization.property(
      'agent_response_event',
      core.serialization.lazy(() => agentResponseClientEventData),
    ),
  });
export const agentResponseClientEventResponse = agentResponseClientEvent;
export const agentResponseClientEventRequest = agentResponseClientEvent;
