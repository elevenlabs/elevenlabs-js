import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketTagIdsChangedEventResponseAuthor,
  ticketTagIdsChangedEventResponseAuthor,
} from './TicketTagIdsChangedEventResponseAuthor';
import {
  TicketTagIdsChangedEventResponseType,
  ticketTagIdsChangedEventResponseType,
} from './TicketTagIdsChangedEventResponseType';

export interface TicketTagIdsChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketTagIdsChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'tag_ids_changed';
  before: string[];
  after: string[];
}
/**
 * zurg schema for the TicketTagIdsChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketTagIdsChangedEventResponse: core.serialization.Schema<
  any,
  TicketTagIdsChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketTagIdsChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.list(core.serialization.string()),
  after: core.serialization.list(core.serialization.string()),
}) as unknown as core.serialization.Schema<any, TicketTagIdsChangedEventResponse>;
export const ticketTagIdsChangedEventResponseResponse = ticketTagIdsChangedEventResponse;
export const ticketTagIdsChangedEventResponseRequest = ticketTagIdsChangedEventResponse;
