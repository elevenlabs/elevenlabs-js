import * as core from '../../core';

export interface AgentResponseCorrectionAgentResponseCorrectionEvent {
  originalAgentResponse: string;
  correctedAgentResponse: string;
  eventId: number;
  responseId: string;
}
/**
 * zurg schema for the AgentResponseCorrectionAgentResponseCorrectionEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseCorrectionAgentResponseCorrectionEvent: core.serialization.Schema<
  any,
  AgentResponseCorrectionAgentResponseCorrectionEvent
> = core.serialization.object({
  originalAgentResponse: core.serialization.property(
    'original_agent_response',
    core.serialization.string(),
  ),
  correctedAgentResponse: core.serialization.property(
    'corrected_agent_response',
    core.serialization.string(),
  ),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  responseId: core.serialization.property('response_id', core.serialization.string()),
});
export const agentResponseCorrectionAgentResponseCorrectionEventResponse =
  agentResponseCorrectionAgentResponseCorrectionEvent;
export const agentResponseCorrectionAgentResponseCorrectionEventRequest =
  agentResponseCorrectionAgentResponseCorrectionEvent;
