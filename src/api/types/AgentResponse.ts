import * as core from '../../core';
import { Type1, type1 } from './Type1';

export interface AgentResponse {
  type: 'agent_response';
  eventId: number;
  content?: string;
  isFinal?: boolean;
}
/**
 * zurg schema for the AgentResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponse: core.serialization.Schema<any, AgentResponse> =
  core.serialization.object({
    eventId: core.serialization.property('event_id', core.serialization.number()),
    content: core.serialization.string().optional(),
    isFinal: core.serialization.property('is_final', core.serialization.boolean().optional()),
  }) as unknown as core.serialization.Schema<any, AgentResponse>;
export const agentResponseResponse = agentResponse;
export const agentResponseRequest = agentResponse;
