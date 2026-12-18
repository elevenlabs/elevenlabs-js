import * as core from '../../core';
import {
  TicketSubscriberRequestType,
  ticketSubscriberRequestType,
} from './TicketSubscriberRequestType';

export interface TicketSubscriberRequest {
  type?: TicketSubscriberRequestType;
  id: string;
}
/**
 * zurg schema for the TicketSubscriberRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSubscriberRequest: core.serialization.Schema<any, TicketSubscriberRequest> =
  core.serialization.object({
    type: core.serialization.lazy(() => ticketSubscriberRequestType).optional(),
    id: core.serialization.string(),
  });
export const ticketSubscriberRequestResponse = ticketSubscriberRequest;
export const ticketSubscriberRequestRequest = ticketSubscriberRequest;
