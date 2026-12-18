import * as core from '../../core';

export interface TicketTagResponse {
  id: string;
  name: string;
  archived: boolean;
}
/**
 * zurg schema for the TicketTagResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketTagResponse: core.serialization.Schema<any, TicketTagResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
    archived: core.serialization.boolean(),
  });
export const ticketTagResponseResponse = ticketTagResponse;
export const ticketTagResponseRequest = ticketTagResponse;
