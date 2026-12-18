import * as core from '../../core';
import {
  AgentResponseMetadataClientEventData,
  agentResponseMetadataClientEventData,
} from './AgentResponseMetadataClientEventData';

export interface AgentResponseMetadataStreamedEvent {
  agentResponseMetadataEvent: AgentResponseMetadataClientEventData;
}
/**
 * zurg schema for the AgentResponseMetadataStreamedEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseMetadataStreamedEvent: core.serialization.Schema<
  any,
  AgentResponseMetadataStreamedEvent
> = core.serialization.object({
  agentResponseMetadataEvent: core.serialization.property(
    'agent_response_metadata_event',
    core.serialization.lazy(() => agentResponseMetadataClientEventData),
  ),
});
export const agentResponseMetadataStreamedEventResponse = agentResponseMetadataStreamedEvent;
export const agentResponseMetadataStreamedEventRequest = agentResponseMetadataStreamedEvent;
