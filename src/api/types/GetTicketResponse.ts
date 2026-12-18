import * as core from '../../core';
import { TicketStatus, ticketStatus } from './TicketStatus';
import { TicketPriority, ticketPriority } from './TicketPriority';
import { TicketRequesterResponse, ticketRequesterResponse } from './TicketRequesterResponse';
import { GetTicketResponseAssignee, getTicketResponseAssignee } from './GetTicketResponseAssignee';
import {
  GetTicketResponseSecondaryAssignee,
  getTicketResponseSecondaryAssignee,
} from './GetTicketResponseSecondaryAssignee';
import { TicketSubscriberResponse, ticketSubscriberResponse } from './TicketSubscriberResponse';
import { TicketSlaSummaryResponse, ticketSlaSummaryResponse } from './TicketSlaSummaryResponse';
import {
  GetTicketResponseEventsItem,
  getTicketResponseEventsItem,
} from './GetTicketResponseEventsItem';

export interface GetTicketResponse {
  id: string;
  subject: string;
  description?: string;
  status: TicketStatus;
  priority?: TicketPriority;
  requester?: TicketRequesterResponse;
  tagIds: string[];
  assignee?: GetTicketResponseAssignee;
  secondaryAssignee?: GetTicketResponseSecondaryAssignee;
  subscribers: TicketSubscriberResponse[];
  sla?: TicketSlaSummaryResponse;
  deadlineAtUnixSecs?: number;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
  events: GetTicketResponseEventsItem[];
}
/**
 * zurg schema for the GetTicketResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getTicketResponse: core.serialization.Schema<any, GetTicketResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    subject: core.serialization.string(),
    description: core.serialization.string().optional(),
    status: core.serialization.lazy(() => ticketStatus),
    priority: core.serialization.lazy(() => ticketPriority).optional(),
    requester: core.serialization.lazy(() => ticketRequesterResponse).optional(),
    tagIds: core.serialization.property(
      'tag_ids',
      core.serialization.list(core.serialization.string()),
    ),
    assignee: core.serialization.lazy(() => getTicketResponseAssignee).optional(),
    secondaryAssignee: core.serialization.property(
      'secondary_assignee',
      core.serialization.lazy(() => getTicketResponseSecondaryAssignee).optional(),
    ),
    subscribers: core.serialization.list(core.serialization.lazy(() => ticketSubscriberResponse)),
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
    events: core.serialization.list(core.serialization.lazy(() => getTicketResponseEventsItem)),
  });
export const getTicketResponseResponse = getTicketResponse;
export const getTicketResponseRequest = getTicketResponse;
