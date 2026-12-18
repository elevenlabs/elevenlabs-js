import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTicketResponseRequest,
  getTicketResponseResponse,
} from '../../api/types/GetTicketResponse';
import type { GetTicketResponseAssignee } from './GetTicketResponseAssignee';
import type { GetTicketResponseEventsItem } from './GetTicketResponseEventsItem';
import type { GetTicketResponseSecondaryAssignee } from './GetTicketResponseSecondaryAssignee';
import type { TicketPriority } from './TicketPriority';
import type { TicketRequesterResponse } from './TicketRequesterResponse';
import type { TicketSlaSummaryResponse } from './TicketSlaSummaryResponse';
import type { TicketStatus } from './TicketStatus';
import type { TicketSubscriberResponse } from './TicketSubscriberResponse';

export const GetTicketResponse: core.serialization.Schema<
  GetTicketResponse.Raw,
  ElevenLabs.GetTicketResponse
> = getTicketResponseResponse;

export declare namespace GetTicketResponse {
  export interface Raw {
    id: string;
    subject: string;
    description: string | null;
    status: TicketStatus.Raw;
    priority: TicketPriority.Raw | null;
    requester: TicketRequesterResponse.Raw | null;
    tag_ids: string[];
    assignee: GetTicketResponseAssignee.Raw | null;
    secondary_assignee: GetTicketResponseSecondaryAssignee.Raw | null;
    subscribers: TicketSubscriberResponse.Raw[];
    sla: TicketSlaSummaryResponse.Raw | null;
    deadline_at_unix_secs: number | null;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    events: GetTicketResponseEventsItem.Raw[];
  }
}
