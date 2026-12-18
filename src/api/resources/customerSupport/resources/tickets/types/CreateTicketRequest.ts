import * as core from '../../../../../../core';
import {
  CreateTicketRequestRequester,
  createTicketRequestRequester,
} from './CreateTicketRequestRequester';
import { CreateTicketRequestAuthor, createTicketRequestAuthor } from './CreateTicketRequestAuthor';
import { TicketPriority, ticketPriority } from '../../../../../types/TicketPriority';
import {
  CreateTicketRequestAssignee,
  createTicketRequestAssignee,
} from './CreateTicketRequestAssignee';
import {
  CreateTicketRequestSecondaryAssignee,
  createTicketRequestSecondaryAssignee,
} from './CreateTicketRequestSecondaryAssignee';
import {
  TicketSubscriberRequest,
  ticketSubscriberRequest,
} from '../../../../../types/TicketSubscriberRequest';

export interface CreateTicketRequest {
  requester?: CreateTicketRequestRequester;
  author: CreateTicketRequestAuthor;
  subject: string;
  description?: string;
  priority?: TicketPriority;
  deadlineAtUnixSecs?: number;
  tagIds?: string[];
  assignee?: CreateTicketRequestAssignee;
  secondaryAssignee?: CreateTicketRequestSecondaryAssignee;
  subscribers?: TicketSubscriberRequest[];
}
/**
 * zurg schema for the CreateTicketRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTicketRequest: core.serialization.Schema<any, CreateTicketRequest> =
  core.serialization.object({
    requester: core.serialization.lazy(() => createTicketRequestRequester).optional(),
    author: core.serialization.lazy(() => createTicketRequestAuthor),
    subject: core.serialization.string(),
    description: core.serialization.string().optional(),
    priority: core.serialization.lazy(() => ticketPriority).optional(),
    deadlineAtUnixSecs: core.serialization.property(
      'deadline_at_unix_secs',
      core.serialization.number().optional(),
    ),
    tagIds: core.serialization.property(
      'tag_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    assignee: core.serialization.lazy(() => createTicketRequestAssignee).optional(),
    secondaryAssignee: core.serialization.property(
      'secondary_assignee',
      core.serialization.lazy(() => createTicketRequestSecondaryAssignee).optional(),
    ),
    subscribers: core.serialization
      .list(core.serialization.lazy(() => ticketSubscriberRequest))
      .optional(),
  });
export const createTicketRequestResponse = createTicketRequest;
export const createTicketRequestRequest = createTicketRequest;
