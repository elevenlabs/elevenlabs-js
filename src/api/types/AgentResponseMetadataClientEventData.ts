import * as core from '../../core';

export interface AgentResponseMetadataClientEventData {
  metadata: Record<string, unknown>;
  eventId: number;
}
/**
 * zurg schema for the AgentResponseMetadataClientEventData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseMetadataClientEventData: core.serialization.Schema<
  any,
  AgentResponseMetadataClientEventData
> = core.serialization.object({
  metadata: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const agentResponseMetadataClientEventDataResponse = agentResponseMetadataClientEventData;
export const agentResponseMetadataClientEventDataRequest = agentResponseMetadataClientEventData;
