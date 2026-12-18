import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketArchivedEventResponseAuthor,
  ticketArchivedEventResponseAuthor,
} from './TicketArchivedEventResponseAuthor';
import {
  TicketArchivedEventResponseType,
  ticketArchivedEventResponseType,
} from './TicketArchivedEventResponseType';

export interface TicketArchivedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketArchivedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'ticket_archived';
}
/**
 * zurg schema for the TicketArchivedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketArchivedEventResponse: core.serialization.Schema<
  any,
  TicketArchivedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketArchivedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
}) as unknown as core.serialization.Schema<any, TicketArchivedEventResponse>;
export const ticketArchivedEventResponseResponse = ticketArchivedEventResponse;
export const ticketArchivedEventResponseRequest = ticketArchivedEventResponse;
