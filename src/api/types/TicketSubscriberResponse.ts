import * as core from '../../core';
import {
  TicketSubscriberResponseType,
  ticketSubscriberResponseType,
} from './TicketSubscriberResponseType';

export interface TicketSubscriberResponse {
  type: TicketSubscriberResponseType;
  id: string;
  name?: string;
  email?: string;
}
/**
 * zurg schema for the TicketSubscriberResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSubscriberResponse: core.serialization.Schema<any, TicketSubscriberResponse> =
  core.serialization.object({
    type: core.serialization.lazy(() => ticketSubscriberResponseType),
    id: core.serialization.string(),
    name: core.serialization.string().optional(),
    email: core.serialization.string().optional(),
  });
export const ticketSubscriberResponseResponse = ticketSubscriberResponse;
export const ticketSubscriberResponseRequest = ticketSubscriberResponse;
