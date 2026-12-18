import * as core from '../../../../../../core';

export interface UpdateTicketTagRequest {
  name?: string;
  archived?: boolean;
}
/**
 * zurg schema for the UpdateTicketTagRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateTicketTagRequest: core.serialization.Schema<any, UpdateTicketTagRequest> =
  core.serialization.object({
    name: core.serialization.string().optional(),
    archived: core.serialization.boolean().optional(),
  });
export const updateTicketTagRequestResponse = updateTicketTagRequest;
export const updateTicketTagRequestRequest = updateTicketTagRequest;
