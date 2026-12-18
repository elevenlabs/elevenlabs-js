import * as core from '../../core';
import { TicketStatus, ticketStatus } from './TicketStatus';
import { TicketPriority, ticketPriority } from './TicketPriority';
import { TicketRequesterResponse, ticketRequesterResponse } from './TicketRequesterResponse';
import {
  TicketListItemResponseAssignee,
  ticketListItemResponseAssignee,
} from './TicketListItemResponseAssignee';
import {
  TicketListItemResponseSecondaryAssignee,
  ticketListItemResponseSecondaryAssignee,
} from './TicketListItemResponseSecondaryAssignee';
import { TicketSubscriberResponse, ticketSubscriberResponse } from './TicketSubscriberResponse';
import { TicketSlaSummaryResponse, ticketSlaSummaryResponse } from './TicketSlaSummaryResponse';

export interface TicketListItemResponse {
  id: string;
  subject: string;
  status: TicketStatus;
  priority?: TicketPriority;
  requester?: TicketRequesterResponse;
  assignee?: TicketListItemResponseAssignee;
  secondaryAssignee?: TicketListItemResponseSecondaryAssignee;
  subscribers: TicketSubscriberResponse[];
  tagIds: string[];
  sla?: TicketSlaSummaryResponse;
  deadlineAtUnixSecs?: number;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
}
/**
 * zurg schema for the TicketListItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ticketListItemResponse: core.serialization.Schema<any, TicketListItemResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    subject: core.serialization.string(),
    status: core.serialization.lazy(() => ticketStatus),
    priority: core.serialization.lazy(() => ticketPriority).optional(),
    requester: core.serialization.lazy(() => ticketRequesterResponse).optional(),
    assignee: core.serialization.lazy(() => ticketListItemResponseAssignee).optional(),
    secondaryAssignee: core.serialization.property(
      'secondary_assignee',
      core.serialization.lazy(() => ticketListItemResponseSecondaryAssignee).optional(),
    ),
    subscribers: core.serialization.list(core.serialization.lazy(() => ticketSubscriberResponse)),
    tagIds: core.serialization.property(
      'tag_ids',
      core.serialization.list(core.serialization.string()),
    ),
    sla: core.serialization.lazy(() => ticketSlaSummaryResponse).optional(),
    deadlineAtUnixSecs: core.serialization.property(
      'deadline_at_unix_secs',
      core.serialization.number().optional(),
    ),
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
  });
export const ticketListItemResponseResponse = ticketListItemResponse;
export const ticketListItemResponseRequest = ticketListItemResponse;
