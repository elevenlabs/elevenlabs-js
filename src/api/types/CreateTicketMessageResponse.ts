import * as core from '../../core';
import {
  TicketMessageEventResponse,
  ticketMessageEventResponse,
} from './TicketMessageEventResponse';

export interface CreateTicketMessageResponse {
  ticketId: string;
  event: TicketMessageEventResponse;
}
/**
 * zurg schema for the CreateTicketMessageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTicketMessageResponse: core.serialization.Schema<
  any,
  CreateTicketMessageResponse
> = core.serialization.object({
  ticketId: core.serialization.property('ticket_id', core.serialization.string()),
  event: core.serialization.lazy(() => ticketMessageEventResponse),
});
export const createTicketMessageResponseResponse = createTicketMessageResponse;
export const createTicketMessageResponseRequest = createTicketMessageResponse;
