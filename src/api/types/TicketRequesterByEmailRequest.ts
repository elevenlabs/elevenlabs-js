import * as core from '../../core';

export interface TicketRequesterByEmailRequest {
  value: string;
  fullName?: string;
}
/**
 * zurg schema for the TicketRequesterByEmailRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketRequesterByEmailRequest: core.serialization.Schema<
  any,
  TicketRequesterByEmailRequest
> = core.serialization.object({
  value: core.serialization.string(),
  fullName: core.serialization.property('full_name', core.serialization.string().optional()),
});
export const ticketRequesterByEmailRequestResponse = ticketRequesterByEmailRequest;
export const ticketRequesterByEmailRequestRequest = ticketRequesterByEmailRequest;
