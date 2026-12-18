import * as core from '../../core';

export interface TicketHumanAgentAssigneeRequest {
  id: string;
}
/**
 * zurg schema for the TicketHumanAgentAssigneeRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketHumanAgentAssigneeRequest: core.serialization.Schema<
  any,
  TicketHumanAgentAssigneeRequest
> = core.serialization.object({
  id: core.serialization.string(),
});
export const ticketHumanAgentAssigneeRequestResponse = ticketHumanAgentAssigneeRequest;
export const ticketHumanAgentAssigneeRequestRequest = ticketHumanAgentAssigneeRequest;
