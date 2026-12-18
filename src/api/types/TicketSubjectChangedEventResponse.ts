import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketSubjectChangedEventResponseAuthor,
  ticketSubjectChangedEventResponseAuthor,
} from './TicketSubjectChangedEventResponseAuthor';
import {
  TicketSubjectChangedEventResponseType,
  ticketSubjectChangedEventResponseType,
} from './TicketSubjectChangedEventResponseType';

export interface TicketSubjectChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketSubjectChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'subject_changed';
  before: string;
  after: string;
}
/**
 * zurg schema for the TicketSubjectChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSubjectChangedEventResponse: core.serialization.Schema<
  any,
  TicketSubjectChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketSubjectChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.string(),
  after: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TicketSubjectChangedEventResponse>;
export const ticketSubjectChangedEventResponseResponse = ticketSubjectChangedEventResponse;
export const ticketSubjectChangedEventResponseRequest = ticketSubjectChangedEventResponse;
