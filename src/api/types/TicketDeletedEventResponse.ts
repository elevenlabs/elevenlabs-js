import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketDeletedEventResponseAuthor,
  ticketDeletedEventResponseAuthor,
} from './TicketDeletedEventResponseAuthor';
import {
  TicketDeletedEventResponseType,
  ticketDeletedEventResponseType,
} from './TicketDeletedEventResponseType';

export interface TicketDeletedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketDeletedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'ticket_deleted';
}
/**
 * zurg schema for the TicketDeletedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketDeletedEventResponse: core.serialization.Schema<
  any,
  TicketDeletedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketDeletedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
}) as unknown as core.serialization.Schema<any, TicketDeletedEventResponse>;
export const ticketDeletedEventResponseResponse = ticketDeletedEventResponse;
export const ticketDeletedEventResponseRequest = ticketDeletedEventResponse;
