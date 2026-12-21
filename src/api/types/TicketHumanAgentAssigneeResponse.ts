import * as core from '../../core';
import {
  TicketHumanAgentAssigneeResponseType,
  ticketHumanAgentAssigneeResponseType,
} from './TicketHumanAgentAssigneeResponseType';

export interface TicketHumanAgentAssigneeResponse {
  type: 'human_agent';
  id: string;
  name?: string;
  email?: string;
}
/**
 * zurg schema for the TicketHumanAgentAssigneeResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketHumanAgentAssigneeResponse: core.serialization.Schema<
  any,
  TicketHumanAgentAssigneeResponse
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
  email: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, TicketHumanAgentAssigneeResponse>;
export const ticketHumanAgentAssigneeResponseResponse = ticketHumanAgentAssigneeResponse;
export const ticketHumanAgentAssigneeResponseRequest = ticketHumanAgentAssigneeResponse;
