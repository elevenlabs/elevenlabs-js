import * as core from '../../../../../../core';

export interface CreateTicketTagRequest {
  name: string;
}
/**
 * zurg schema for the CreateTicketTagRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTicketTagRequest: core.serialization.Schema<any, CreateTicketTagRequest> =
  core.serialization.object({
    name: core.serialization.string(),
  });
export const createTicketTagRequestResponse = createTicketTagRequest;
export const createTicketTagRequestRequest = createTicketTagRequest;
