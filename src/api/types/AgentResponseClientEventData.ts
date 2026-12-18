import * as core from '../../core';
import { AgentResponseType, agentResponseType } from './AgentResponseType';
import { AgentResponseAttachment, agentResponseAttachment } from './AgentResponseAttachment';

export interface AgentResponseClientEventData {
  agentResponse: string;
  eventId: number;
  responseId: string;
  inResponseToIds?: string[];
  responseType?: AgentResponseType;
  attachments?: AgentResponseAttachment[];
}
/**
 * zurg schema for the AgentResponseClientEventData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseClientEventData: core.serialization.Schema<
  any,
  AgentResponseClientEventData
> = core.serialization.object({
  agentResponse: core.serialization.property('agent_response', core.serialization.string()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  responseId: core.serialization.property('response_id', core.serialization.string()),
  inResponseToIds: core.serialization.property(
    'in_response_to_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  responseType: core.serialization.property(
    'response_type',
    core.serialization.lazy(() => agentResponseType).optional(),
  ),
  attachments: core.serialization
    .list(core.serialization.lazy(() => agentResponseAttachment))
    .optional(),
});
export const agentResponseClientEventDataResponse = agentResponseClientEventData;
export const agentResponseClientEventDataRequest = agentResponseClientEventData;
