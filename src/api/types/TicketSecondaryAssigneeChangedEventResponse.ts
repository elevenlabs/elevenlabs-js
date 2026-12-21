import * as core from '../../core';
import { TicketEventVisibility, ticketEventVisibility } from './TicketEventVisibility';
import {
  TicketSecondaryAssigneeChangedEventResponseAuthor,
  ticketSecondaryAssigneeChangedEventResponseAuthor,
} from './TicketSecondaryAssigneeChangedEventResponseAuthor';
import {
  TicketSecondaryAssigneeChangedEventResponseType,
  ticketSecondaryAssigneeChangedEventResponseType,
} from './TicketSecondaryAssigneeChangedEventResponseType';
import {
  TicketSecondaryAssigneeChangedEventResponseBefore,
  ticketSecondaryAssigneeChangedEventResponseBefore,
} from './TicketSecondaryAssigneeChangedEventResponseBefore';
import {
  TicketSecondaryAssigneeChangedEventResponseAfter,
  ticketSecondaryAssigneeChangedEventResponseAfter,
} from './TicketSecondaryAssigneeChangedEventResponseAfter';

export interface TicketSecondaryAssigneeChangedEventResponse {
  id: string;
  visibility: TicketEventVisibility;
  author: TicketSecondaryAssigneeChangedEventResponseAuthor;
  createdAtUnixSecs: number;
  type: 'secondary_assignee_changed';
  before?: TicketSecondaryAssigneeChangedEventResponseBefore;
  after?: TicketSecondaryAssigneeChangedEventResponseAfter;
}
/**
 * zurg schema for the TicketSecondaryAssigneeChangedEventResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketSecondaryAssigneeChangedEventResponse: core.serialization.Schema<
  any,
  TicketSecondaryAssigneeChangedEventResponse
> = core.serialization.object({
  id: core.serialization.string(),
  visibility: core.serialization.lazy(() => ticketEventVisibility),
  author: core.serialization.lazy(() => ticketSecondaryAssigneeChangedEventResponseAuthor),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  before: core.serialization
    .lazy(() => ticketSecondaryAssigneeChangedEventResponseBefore)
    .optional(),
  after: core.serialization.lazy(() => ticketSecondaryAssigneeChangedEventResponseAfter).optional(),
}) as unknown as core.serialization.Schema<any, TicketSecondaryAssigneeChangedEventResponse>;
export const ticketSecondaryAssigneeChangedEventResponseResponse =
  ticketSecondaryAssigneeChangedEventResponse;
export const ticketSecondaryAssigneeChangedEventResponseRequest =
  ticketSecondaryAssigneeChangedEventResponse;
