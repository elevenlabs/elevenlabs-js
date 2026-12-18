import * as core from '../../core';
import {
  TicketEventRequesterAuthorResponseType,
  ticketEventRequesterAuthorResponseType,
} from './TicketEventRequesterAuthorResponseType';

export interface TicketEventRequesterAuthorResponse {
  id?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email?: string;
  type: 'requester';
}
/**
 * zurg schema for the TicketEventRequesterAuthorResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketEventRequesterAuthorResponse: core.serialization.Schema<
  any,
  TicketEventRequesterAuthorResponse
> = core.serialization.object({
  id: core.serialization.string().optional(),
  firstName: core.serialization.property('first_name', core.serialization.string().optional()),
  lastName: core.serialization.property('last_name', core.serialization.string().optional()),
  fullName: core.serialization.property('full_name', core.serialization.string().optional()),
  email: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, TicketEventRequesterAuthorResponse>;
export const ticketEventRequesterAuthorResponseResponse = ticketEventRequesterAuthorResponse;
export const ticketEventRequesterAuthorResponseRequest = ticketEventRequesterAuthorResponse;
