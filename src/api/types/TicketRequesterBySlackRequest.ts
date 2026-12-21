import * as core from '../../core';

export interface TicketRequesterBySlackRequest {
  teamId: string;
  userId: string;
  fullName?: string;
}
/**
 * zurg schema for the TicketRequesterBySlackRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketRequesterBySlackRequest: core.serialization.Schema<
  any,
  TicketRequesterBySlackRequest
> = core.serialization.object({
  teamId: core.serialization.property('team_id', core.serialization.string()),
  userId: core.serialization.property('user_id', core.serialization.string()),
  fullName: core.serialization.property('full_name', core.serialization.string().optional()),
});
export const ticketRequesterBySlackRequestResponse = ticketRequesterBySlackRequest;
export const ticketRequesterBySlackRequestRequest = ticketRequesterBySlackRequest;
