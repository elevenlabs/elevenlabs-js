import * as core from '../../core';

export interface TicketAiAgentAssigneeRequest {
  id: string;
}
/**
 * zurg schema for the TicketAiAgentAssigneeRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketAiAgentAssigneeRequest: core.serialization.Schema<
  any,
  TicketAiAgentAssigneeRequest
> = core.serialization.object({
  id: core.serialization.string(),
});
export const ticketAiAgentAssigneeRequestResponse = ticketAiAgentAssigneeRequest;
export const ticketAiAgentAssigneeRequestRequest = ticketAiAgentAssigneeRequest;
