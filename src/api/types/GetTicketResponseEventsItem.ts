import * as core from '../../core';
import {
  TicketMessageEventResponse as _TicketMessageEventResponse,
  ticketMessageEventResponse,
} from './TicketMessageEventResponse';
import {
  TicketCreatedEventResponse as _TicketCreatedEventResponse,
  ticketCreatedEventResponse,
} from './TicketCreatedEventResponse';
import {
  TicketDeletedEventResponse as _TicketDeletedEventResponse,
  ticketDeletedEventResponse,
} from './TicketDeletedEventResponse';
import {
  TicketArchivedEventResponse as _TicketArchivedEventResponse,
  ticketArchivedEventResponse,
} from './TicketArchivedEventResponse';
import {
  TicketAssigneeChangedEventResponse as _TicketAssigneeChangedEventResponse,
  ticketAssigneeChangedEventResponse,
} from './TicketAssigneeChangedEventResponse';
import {
  TicketSecondaryAssigneeChangedEventResponse as _TicketSecondaryAssigneeChangedEventResponse,
  ticketSecondaryAssigneeChangedEventResponse,
} from './TicketSecondaryAssigneeChangedEventResponse';
import {
  TicketSubscribersChangedEventResponse as _TicketSubscribersChangedEventResponse,
  ticketSubscribersChangedEventResponse,
} from './TicketSubscribersChangedEventResponse';
import {
  TicketSubjectChangedEventResponse as _TicketSubjectChangedEventResponse,
  ticketSubjectChangedEventResponse,
} from './TicketSubjectChangedEventResponse';
import {
  TicketPriorityChangedEventResponse as _TicketPriorityChangedEventResponse,
  ticketPriorityChangedEventResponse,
} from './TicketPriorityChangedEventResponse';
import {
  TicketStatusChangedEventResponse as _TicketStatusChangedEventResponse,
  ticketStatusChangedEventResponse,
} from './TicketStatusChangedEventResponse';
import {
  TicketDeadlineChangedEventResponse as _TicketDeadlineChangedEventResponse,
  ticketDeadlineChangedEventResponse,
} from './TicketDeadlineChangedEventResponse';
import {
  TicketTagIdsChangedEventResponse as _TicketTagIdsChangedEventResponse,
  ticketTagIdsChangedEventResponse,
} from './TicketTagIdsChangedEventResponse';

export type GetTicketResponseEventsItem =
  | GetTicketResponseEventsItem.Message
  | GetTicketResponseEventsItem.TicketCreated
  | GetTicketResponseEventsItem.TicketDeleted
  | GetTicketResponseEventsItem.TicketArchived
  | GetTicketResponseEventsItem.AssigneeChanged
  | GetTicketResponseEventsItem.SecondaryAssigneeChanged
  | GetTicketResponseEventsItem.SubscribersChanged
  | GetTicketResponseEventsItem.SubjectChanged
  | GetTicketResponseEventsItem.PriorityChanged
  | GetTicketResponseEventsItem.StatusChanged
  | GetTicketResponseEventsItem.DeadlineChanged
  | GetTicketResponseEventsItem.TagIdsChanged;

export namespace GetTicketResponseEventsItem {
  export interface Message extends _TicketMessageEventResponse {
    type: 'message';
  }
  export interface TicketCreated extends _TicketCreatedEventResponse {
    type: 'ticket_created';
  }
  export interface TicketDeleted extends _TicketDeletedEventResponse {
    type: 'ticket_deleted';
  }
  export interface TicketArchived extends _TicketArchivedEventResponse {
    type: 'ticket_archived';
  }
  export interface AssigneeChanged extends _TicketAssigneeChangedEventResponse {
    type: 'assignee_changed';
  }
  export interface SecondaryAssigneeChanged extends _TicketSecondaryAssigneeChangedEventResponse {
    type: 'secondary_assignee_changed';
  }
  export interface SubscribersChanged extends _TicketSubscribersChangedEventResponse {
    type: 'subscribers_changed';
  }
  export interface SubjectChanged extends _TicketSubjectChangedEventResponse {
    type: 'subject_changed';
  }
  export interface PriorityChanged extends _TicketPriorityChangedEventResponse {
    type: 'priority_changed';
  }
  export interface StatusChanged extends _TicketStatusChangedEventResponse {
    type: 'status_changed';
  }
  export interface DeadlineChanged extends _TicketDeadlineChangedEventResponse {
    type: 'deadline_changed';
  }
  export interface TagIdsChanged extends _TicketTagIdsChangedEventResponse {
    type: 'tag_ids_changed';
  }
}

export const getTicketResponseEventsItem: core.serialization.Schema<
  any,
  GetTicketResponseEventsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  message: core.serialization.lazyObject(
    () => ticketMessageEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  ticket_created: core.serialization.lazyObject(
    () => ticketCreatedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  ticket_deleted: core.serialization.lazyObject(
    () => ticketDeletedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  ticket_archived: core.serialization.lazyObject(
    () => ticketArchivedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  assignee_changed: core.serialization.lazyObject(
    () =>
      ticketAssigneeChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  secondary_assignee_changed: core.serialization.lazyObject(
    () =>
      ticketSecondaryAssigneeChangedEventResponse as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  subscribers_changed: core.serialization.lazyObject(
    () =>
      ticketSubscribersChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  subject_changed: core.serialization.lazyObject(
    () => ticketSubjectChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  priority_changed: core.serialization.lazyObject(
    () =>
      ticketPriorityChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  status_changed: core.serialization.lazyObject(
    () => ticketStatusChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  deadline_changed: core.serialization.lazyObject(
    () =>
      ticketDeadlineChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  tag_ids_changed: core.serialization.lazyObject(
    () => ticketTagIdsChangedEventResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getTicketResponseEventsItemResponse = getTicketResponseEventsItem;
export const getTicketResponseEventsItemRequest = getTicketResponseEventsItem;
