import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketPriorityChangedEventResponseAuthor,
  ticketPriorityChangedEventResponseAuthor,
} from './TicketPriorityChangedEventResponseAuthor';
import {
  TicketPriorityChangedEventResponseType,
  ticketPriorityChangedEventResponseType,
} from './TicketPriorityChangedEventResponseType';
import { TicketPriority, ticketPriority } from './TicketPriority';

export interface TicketPriorityChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketPriorityChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'priority_changed';
  before?: TicketPriority;
  after?: TicketPriority;
}
/**
 * zurg schema for the TicketPriorityChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketPriorityChangedEventResponse: core.serialization.Schema<
  any,
  TicketPriorityChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketPriorityChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.lazy(() => ticketPriority).optional(),
  after: core.serialization.lazy(() => ticketPriority).optional(),
}) as unknown as core.serialization.Schema<any, TicketPriorityChangedEventResponse>;
export const ticketPriorityChangedEventResponseResponse = ticketPriorityChangedEventResponse;
export const ticketPriorityChangedEventResponseRequest = ticketPriorityChangedEventResponse;
