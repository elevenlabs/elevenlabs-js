import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTicketResponseEventsItemRequest,
  getTicketResponseEventsItemResponse,
} from '../../api/types/GetTicketResponseEventsItem';
import type { TicketArchivedEventResponse as _TicketArchivedEventResponse } from './TicketArchivedEventResponse';
import type { TicketAssigneeChangedEventResponse as _TicketAssigneeChangedEventResponse } from './TicketAssigneeChangedEventResponse';
import type { TicketCreatedEventResponse as _TicketCreatedEventResponse } from './TicketCreatedEventResponse';
import type { TicketDeadlineChangedEventResponse as _TicketDeadlineChangedEventResponse } from './TicketDeadlineChangedEventResponse';
import type { TicketDeletedEventResponse as _TicketDeletedEventResponse } from './TicketDeletedEventResponse';
import type { TicketMessageEventResponse as _TicketMessageEventResponse } from './TicketMessageEventResponse';
import type { TicketPriorityChangedEventResponse as _TicketPriorityChangedEventResponse } from './TicketPriorityChangedEventResponse';
import type { TicketSecondaryAssigneeChangedEventResponse as _TicketSecondaryAssigneeChangedEventResponse } from './TicketSecondaryAssigneeChangedEventResponse';
import type { TicketStatusChangedEventResponse as _TicketStatusChangedEventResponse } from './TicketStatusChangedEventResponse';
import type { TicketSubjectChangedEventResponse as _TicketSubjectChangedEventResponse } from './TicketSubjectChangedEventResponse';
import type { TicketSubscribersChangedEventResponse as _TicketSubscribersChangedEventResponse } from './TicketSubscribersChangedEventResponse';
import type { TicketTagIdsChangedEventResponse as _TicketTagIdsChangedEventResponse } from './TicketTagIdsChangedEventResponse';

export const GetTicketResponseEventsItem: core.serialization.Schema<
  GetTicketResponseEventsItem.Raw,
  ElevenLabs.GetTicketResponseEventsItem
> = getTicketResponseEventsItemResponse;

export declare namespace GetTicketResponseEventsItem {
  export type Raw =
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

  export interface Message extends _TicketMessageEventResponse.Raw {
    type: 'message';
  }
  export interface TicketCreated extends _TicketCreatedEventResponse.Raw {
    type: 'ticket_created';
  }
  export interface TicketDeleted extends _TicketDeletedEventResponse.Raw {
    type: 'ticket_deleted';
  }
  export interface TicketArchived extends _TicketArchivedEventResponse.Raw {
    type: 'ticket_archived';
  }
  export interface AssigneeChanged extends _TicketAssigneeChangedEventResponse.Raw {
    type: 'assignee_changed';
  }
  export interface SecondaryAssigneeChanged
    extends _TicketSecondaryAssigneeChangedEventResponse.Raw {
    type: 'secondary_assignee_changed';
  }
  export interface SubscribersChanged extends _TicketSubscribersChangedEventResponse.Raw {
    type: 'subscribers_changed';
  }
  export interface SubjectChanged extends _TicketSubjectChangedEventResponse.Raw {
    type: 'subject_changed';
  }
  export interface PriorityChanged extends _TicketPriorityChangedEventResponse.Raw {
    type: 'priority_changed';
  }
  export interface StatusChanged extends _TicketStatusChangedEventResponse.Raw {
    type: 'status_changed';
  }
  export interface DeadlineChanged extends _TicketDeadlineChangedEventResponse.Raw {
    type: 'deadline_changed';
  }
  export interface TagIdsChanged extends _TicketTagIdsChangedEventResponse.Raw {
    type: 'tag_ids_changed';
  }
}
