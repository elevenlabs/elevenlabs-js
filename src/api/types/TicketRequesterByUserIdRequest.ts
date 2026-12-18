import * as core from '../../core';

export interface TicketRequesterByUserIdRequest {
  value: string;
}
/**
 * zurg schema for the TicketRequesterByUserIdRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketRequesterByUserIdRequest: core.serialization.Schema<
  any,
  TicketRequesterByUserIdRequest
> = core.serialization.object({
  value: core.serialization.string(),
});
export const ticketRequesterByUserIdRequestResponse = ticketRequesterByUserIdRequest;
export const ticketRequesterByUserIdRequestRequest = ticketRequesterByUserIdRequest;
