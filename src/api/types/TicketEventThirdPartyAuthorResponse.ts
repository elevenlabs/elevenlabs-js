import * as core from '../../core';
import {
  TicketEventThirdPartyAuthorResponseType,
  ticketEventThirdPartyAuthorResponseType,
} from './TicketEventThirdPartyAuthorResponseType';

export interface TicketEventThirdPartyAuthorResponse {
  id: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email?: string;
  type: 'third_party';
}
/**
 * zurg schema for the TicketEventThirdPartyAuthorResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketEventThirdPartyAuthorResponse: core.serialization.Schema<
  any,
  TicketEventThirdPartyAuthorResponse
> = core.serialization.object({
  id: core.serialization.string(),
  firstName: core.serialization.property('first_name', core.serialization.string().optional()),
  lastName: core.serialization.property('last_name', core.serialization.string().optional()),
  fullName: core.serialization.property('full_name', core.serialization.string().optional()),
  email: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<any, TicketEventThirdPartyAuthorResponse>;
export const ticketEventThirdPartyAuthorResponseResponse = ticketEventThirdPartyAuthorResponse;
export const ticketEventThirdPartyAuthorResponseRequest = ticketEventThirdPartyAuthorResponse;
