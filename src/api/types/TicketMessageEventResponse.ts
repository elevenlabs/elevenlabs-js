import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketMessageEventResponseAuthor,
  ticketMessageEventResponseAuthor,
} from './TicketMessageEventResponseAuthor';
import {
  TicketMessageEventResponseType,
  ticketMessageEventResponseType,
} from './TicketMessageEventResponseType';

export interface TicketMessageEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketMessageEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'message';
  body: string;
}
/**
 * zurg schema for the TicketMessageEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketMessageEventResponse: core.serialization.Schema<
  any,
  TicketMessageEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketMessageEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  type: core.serialization.lazy(() => ticketMessageEventResponseType),
  body: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TicketMessageEventResponse>;
export const ticketMessageEventResponseResponse = ticketMessageEventResponse;
export const ticketMessageEventResponseRequest = ticketMessageEventResponse;
