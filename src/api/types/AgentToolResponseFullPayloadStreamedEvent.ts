import * as core from '../../core';
import {
  AgentToolResponseFullPayloadClientEventData,
  agentToolResponseFullPayloadClientEventData,
} from './AgentToolResponseFullPayloadClientEventData';

export interface AgentToolResponseFullPayloadStreamedEvent {
  agentToolResponseFullPayload: AgentToolResponseFullPayloadClientEventData;
}
/**
 * zurg schema for the AgentToolResponseFullPayloadStreamedEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponseFullPayloadStreamedEvent: core.serialization.Schema<
  any,
  AgentToolResponseFullPayloadStreamedEvent
> = core.serialization.object({
  agentToolResponseFullPayload: core.serialization.property(
    'agent_tool_response_full_payload',
    core.serialization.lazy(() => agentToolResponseFullPayloadClientEventData),
  ),
});
export const agentToolResponseFullPayloadStreamedEventResponse =
  agentToolResponseFullPayloadStreamedEvent;
export const agentToolResponseFullPayloadStreamedEventRequest =
  agentToolResponseFullPayloadStreamedEvent;
