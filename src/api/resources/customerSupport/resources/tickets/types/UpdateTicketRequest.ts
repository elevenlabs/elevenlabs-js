import * as core from '../../../../../../core';
import {
  UpdateTicketRequestArchived,
  updateTicketRequestArchived,
} from './UpdateTicketRequestArchived';
import { TicketStatus, ticketStatus } from '../../../../../types/TicketStatus';
import { TicketPriority, ticketPriority } from '../../../../../types/TicketPriority';
import {
  UpdateTicketRequestAssignee,
  updateTicketRequestAssignee,
} from './UpdateTicketRequestAssignee';
import {
  UpdateTicketRequestSecondaryAssignee,
  updateTicketRequestSecondaryAssignee,
} from './UpdateTicketRequestSecondaryAssignee';
import {
  TicketSubscriberRequest,
  ticketSubscriberRequest,
} from '../../../../../types/TicketSubscriberRequest';

export interface UpdateTicketRequest {
  archived?: UpdateTicketRequestArchived;
  subject?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  deadlineAtUnixSecs?: number;
  tagIds?: string[];
  assignee?: UpdateTicketRequestAssignee;
  secondaryAssignee?: UpdateTicketRequestSecondaryAssignee;
  subscribers?: TicketSubscriberRequest[];
}
/**
 * zurg schema for the UpdateTicketRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateTicketRequest: core.serialization.Schema<any, UpdateTicketRequest> =
  core.serialization.object({
    archived: core.serialization.lazy(() => updateTicketRequestArchived).optional(),
    subject: core.serialization.string().optional(),
    status: core.serialization.lazy(() => ticketStatus).optional(),
    priority: core.serialization.lazy(() => ticketPriority).optional(),
    deadlineAtUnixSecs: core.serialization.property(
      'deadline_at_unix_secs',
      core.serialization.number().optional(),
    ),
    tagIds: core.serialization.property(
      'tag_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    assignee: core.serialization.lazy(() => updateTicketRequestAssignee).optional(),
    secondaryAssignee: core.serialization.property(
      'secondary_assignee',
      core.serialization.lazy(() => updateTicketRequestSecondaryAssignee).optional(),
    ),
    subscribers: core.serialization
      .list(core.serialization.lazy(() => ticketSubscriberRequest))
      .optional(),
  });
export const updateTicketRequestResponse = updateTicketRequest;
export const updateTicketRequestRequest = updateTicketRequest;
