import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketCreatedEventResponseAuthor,
  ticketCreatedEventResponseAuthor,
} from './TicketCreatedEventResponseAuthor';
import {
  TicketCreatedEventResponseType,
  ticketCreatedEventResponseType,
} from './TicketCreatedEventResponseType';
import { TicketPriority, ticketPriority } from './TicketPriority';

export interface TicketCreatedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketCreatedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'ticket_created';
  priority?: TicketPriority;
}
/**
 * zurg schema for the TicketCreatedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketCreatedEventResponse: core.serialization.Schema<
  any,
  TicketCreatedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketCreatedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  priority: core.serialization.lazy(() => ticketPriority).optional(),
}) as unknown as core.serialization.Schema<any, TicketCreatedEventResponse>;
export const ticketCreatedEventResponseResponse = ticketCreatedEventResponse;
export const ticketCreatedEventResponseRequest = ticketCreatedEventResponse;
