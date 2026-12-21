import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketDeadlineChangedEventResponseAuthor,
  ticketDeadlineChangedEventResponseAuthor,
} from './TicketDeadlineChangedEventResponseAuthor';
import {
  TicketDeadlineChangedEventResponseType,
  ticketDeadlineChangedEventResponseType,
} from './TicketDeadlineChangedEventResponseType';

export interface TicketDeadlineChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketDeadlineChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'deadline_changed';
  before?: number;
  after?: number;
}
/**
 * zurg schema for the TicketDeadlineChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketDeadlineChangedEventResponse: core.serialization.Schema<
  any,
  TicketDeadlineChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketDeadlineChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.number().optional(),
  after: core.serialization.number().optional(),
}) as unknown as core.serialization.Schema<any, TicketDeadlineChangedEventResponse>;
export const ticketDeadlineChangedEventResponseResponse = ticketDeadlineChangedEventResponse;
export const ticketDeadlineChangedEventResponseRequest = ticketDeadlineChangedEventResponse;
