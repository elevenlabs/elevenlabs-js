import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketStatusChangedEventResponseAuthor,
  ticketStatusChangedEventResponseAuthor,
} from './TicketStatusChangedEventResponseAuthor';
import {
  TicketStatusChangedEventResponseType,
  ticketStatusChangedEventResponseType,
} from './TicketStatusChangedEventResponseType';
import { TicketStatus, ticketStatus } from './TicketStatus';

export interface TicketStatusChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketStatusChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'status_changed';
  before: TicketStatus;
  after: TicketStatus;
}
/**
 * zurg schema for the TicketStatusChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketStatusChangedEventResponse: core.serialization.Schema<
  any,
  TicketStatusChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketStatusChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.lazy(() => ticketStatus),
  after: core.serialization.lazy(() => ticketStatus),
}) as unknown as core.serialization.Schema<any, TicketStatusChangedEventResponse>;
export const ticketStatusChangedEventResponseResponse = ticketStatusChangedEventResponse;
export const ticketStatusChangedEventResponseRequest = ticketStatusChangedEventResponse;
