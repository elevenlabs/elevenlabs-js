import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketListItemResponseRequest,
  ticketListItemResponseResponse,
} from '../../api/types/TicketListItemResponse';
import type { TicketListItemResponseAssignee } from './TicketListItemResponseAssignee';
import type { TicketListItemResponseSecondaryAssignee } from './TicketListItemResponseSecondaryAssignee';
import type { TicketPriority } from './TicketPriority';
import type { TicketRequesterResponse } from './TicketRequesterResponse';
import type { TicketSlaSummaryResponse } from './TicketSlaSummaryResponse';
import type { TicketStatus } from './TicketStatus';
import type { TicketSubscriberResponse } from './TicketSubscriberResponse';

export const TicketListItemResponse: core.serialization.Schema<
  TicketListItemResponse.Raw,
  ElevenLabs.TicketListItemResponse
> = ticketListItemResponseResponse;

export declare namespace TicketListItemResponse {
  export interface Raw {
    id: string;
    subject: string;
    status: TicketStatus.Raw;
    priority: TicketPriority.Raw | null;
    requester: TicketRequesterResponse.Raw | null;
    assignee: TicketListItemResponseAssignee.Raw | null;
    secondary_assignee: TicketListItemResponseSecondaryAssignee.Raw | null;
    subscribers: TicketSubscriberResponse.Raw[];
    tag_ids: string[];
    sla: TicketSlaSummaryResponse.Raw | null;
    deadline_at_unix_secs: number | null;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
  }
}
