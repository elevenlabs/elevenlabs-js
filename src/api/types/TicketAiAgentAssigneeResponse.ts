import * as core from '../../core';
import {
  TicketAiAgentAssigneeResponseType,
  ticketAiAgentAssigneeResponseType,
} from './TicketAiAgentAssigneeResponseType';

export interface TicketAiAgentAssigneeResponse {
  type: 'ai_agent';
  id: string;
  name?: string;
}
/**
 * zurg schema for the TicketAiAgentAssigneeResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketAiAgentAssigneeResponse: core.serialization.Schema<
  any,
  TicketAiAgentAssigneeResponse
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, TicketAiAgentAssigneeResponse>;
export const ticketAiAgentAssigneeResponseResponse = ticketAiAgentAssigneeResponse;
export const ticketAiAgentAssigneeResponseRequest = ticketAiAgentAssigneeResponse;
