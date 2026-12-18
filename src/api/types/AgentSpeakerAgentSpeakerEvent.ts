import * as core from '../../core';

export interface AgentSpeakerAgentSpeakerEvent {
  voiceId: string;
  eventId: number;
}
/**
 * zurg schema for the AgentSpeakerAgentSpeakerEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSpeakerAgentSpeakerEvent: core.serialization.Schema<
  any,
  AgentSpeakerAgentSpeakerEvent
> = core.serialization.object({
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
});
export const agentSpeakerAgentSpeakerEventResponse = agentSpeakerAgentSpeakerEvent;
export const agentSpeakerAgentSpeakerEventRequest = agentSpeakerAgentSpeakerEvent;
