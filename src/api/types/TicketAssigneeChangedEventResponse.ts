import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketAssigneeChangedEventResponseAuthor,
  ticketAssigneeChangedEventResponseAuthor,
} from './TicketAssigneeChangedEventResponseAuthor';
import {
  TicketAssigneeChangedEventResponseType,
  ticketAssigneeChangedEventResponseType,
} from './TicketAssigneeChangedEventResponseType';
import {
  TicketAssigneeChangedEventResponseBefore,
  ticketAssigneeChangedEventResponseBefore,
} from './TicketAssigneeChangedEventResponseBefore';
import {
  TicketAssigneeChangedEventResponseAfter,
  ticketAssigneeChangedEventResponseAfter,
} from './TicketAssigneeChangedEventResponseAfter';

export interface TicketAssigneeChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketAssigneeChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'assignee_changed';
  before?: TicketAssigneeChangedEventResponseBefore;
  after?: TicketAssigneeChangedEventResponseAfter;
}
/**
 * zurg schema for the TicketAssigneeChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketAssigneeChangedEventResponse: core.serialization.Schema<
  any,
  TicketAssigneeChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketAssigneeChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization.lazy(() => ticketAssigneeChangedEventResponseBefore).optional(),
  after: core.serialization.lazy(() => ticketAssigneeChangedEventResponseAfter).optional(),
}) as unknown as core.serialization.Schema<any, TicketAssigneeChangedEventResponse>;
export const ticketAssigneeChangedEventResponseResponse = ticketAssigneeChangedEventResponse;
export const ticketAssigneeChangedEventResponseRequest = ticketAssigneeChangedEventResponse;
