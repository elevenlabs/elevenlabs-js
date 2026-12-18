import * as core from '../../core';

export type TicketRequesterAuthorRequest = {};
/**
 * zurg schema for the TicketRequesterAuthorRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketRequesterAuthorRequest: core.serialization.Schema<
  any,
  TicketRequesterAuthorRequest
> = core.serialization.object({});
export const ticketRequesterAuthorRequestResponse = ticketRequesterAuthorRequest;
export const ticketRequesterAuthorRequestRequest = ticketRequesterAuthorRequest;
