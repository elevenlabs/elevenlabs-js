import * as core from '../../core';

export interface TicketRequesterResponse {
  id: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email?: string;
}
/**
 * zurg schema for the TicketRequesterResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketRequesterResponse: core.serialization.Schema<any, TicketRequesterResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    firstName: core.serialization.property('first_name', core.serialization.string().optional()),
    lastName: core.serialization.property('last_name', core.serialization.string().optional()),
    fullName: core.serialization.property('full_name', core.serialization.string().optional()),
    email: core.serialization.string().optional(),
  });
export const ticketRequesterResponseResponse = ticketRequesterResponse;
export const ticketRequesterResponseRequest = ticketRequesterResponse;
