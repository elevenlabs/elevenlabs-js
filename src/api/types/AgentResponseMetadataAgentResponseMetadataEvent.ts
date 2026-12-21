import * as core from '../../core';

export interface AgentResponseMetadataAgentResponseMetadataEvent {
  metadata: Record<string, unknown>;
  eventId: number;
}
/**
 * zurg schema for the AgentResponseMetadataAgentResponseMetadataEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseMetadataAgentResponseMetadataEvent: core.serialization.Schema<
  any,
  AgentResponseMetadataAgentResponseMetadataEvent
> = core.serialization.object({
  metadata: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const agentResponseMetadataAgentResponseMetadataEventResponse =
  agentResponseMetadataAgentResponseMetadataEvent;
export const agentResponseMetadataAgentResponseMetadataEventRequest =
  agentResponseMetadataAgentResponseMetadataEvent;
