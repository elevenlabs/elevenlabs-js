import * as core from '../../core';

export type TicketHumanAgentAuthorRequest = {};
/**
 * zurg schema for the TicketHumanAgentAuthorRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketHumanAgentAuthorRequest: core.serialization.Schema<
  any,
  TicketHumanAgentAuthorRequest
> = core.serialization.object({});
export const ticketHumanAgentAuthorRequestResponse = ticketHumanAgentAuthorRequest;
export const ticketHumanAgentAuthorRequestRequest = ticketHumanAgentAuthorRequest;
