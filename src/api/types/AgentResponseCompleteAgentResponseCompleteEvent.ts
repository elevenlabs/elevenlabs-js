import * as core from '../../core';

export interface AgentResponseCompleteAgentResponseCompleteEvent {
  eventId: number;
}
/**
 * zurg schema for the AgentResponseCompleteAgentResponseCompleteEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseCompleteAgentResponseCompleteEvent: core.serialization.Schema<
  any,
  AgentResponseCompleteAgentResponseCompleteEvent
> = core.serialization.object({
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const agentResponseCompleteAgentResponseCompleteEventResponse =
  agentResponseCompleteAgentResponseCompleteEvent;
export const agentResponseCompleteAgentResponseCompleteEventRequest =
  agentResponseCompleteAgentResponseCompleteEvent;
