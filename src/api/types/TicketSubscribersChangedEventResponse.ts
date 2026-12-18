import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketSubscribersChangedEventResponseAuthor,
  ticketSubscribersChangedEventResponseAuthor,
} from './TicketSubscribersChangedEventResponseAuthor';
import {
  TicketSubscribersChangedEventResponseType,
  ticketSubscribersChangedEventResponseType,
} from './TicketSubscribersChangedEventResponseType';
import { TicketSubscriberResponse, ticketSubscriberResponse } from './TicketSubscriberResponse';

export interface TicketSubscribersChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketSubscribersChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'subscribers_changed';
  before: TicketSubscriberResponse[];
  after: TicketSubscriberResponse[];
}
/**
 * zurg schema for the TicketSubscribersChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSubscribersChangedEventResponse: core.serialization.Schema<
  any,
  TicketSubscribersChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketSubscribersChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.list(core.serialization.lazy(() => ticketSubscriberResponse)),
  after: core.serialization.list(core.serialization.lazy(() => ticketSubscriberResponse)),
}) as unknown as core.serialization.Schema<any, TicketSubscribersChangedEventResponse>;
export const ticketSubscribersChangedEventResponseResponse = ticketSubscribersChangedEventResponse;
export const ticketSubscribersChangedEventResponseRequest = ticketSubscribersChangedEventResponse;
