import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTicketRequestRequest,
  updateTicketRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/UpdateTicketRequest';
import type { TicketPriority } from '../../../../../types/TicketPriority';
import type { TicketStatus } from '../../../../../types/TicketStatus';
import type { TicketSubscriberRequest } from '../../../../../types/TicketSubscriberRequest';
import type { UpdateTicketRequestArchived } from './UpdateTicketRequestArchived';
import type { UpdateTicketRequestAssignee } from './UpdateTicketRequestAssignee';
import type { UpdateTicketRequestSecondaryAssignee } from './UpdateTicketRequestSecondaryAssignee';

export const UpdateTicketRequest: core.serialization.Schema<
  UpdateTicketRequest.Raw,
  ElevenLabs.customerSupport.tickets.UpdateTicketRequest
> = updateTicketRequestResponse;

export declare namespace UpdateTicketRequest {
  export interface Raw {
    archived?: UpdateTicketRequestArchived.Raw | null;
    subject?: string | null;
    status?: TicketStatus.Raw | null;
    priority?: TicketPriority.Raw | null;
    deadline_at_unix_secs?: number | null;
    tag_ids?: string[] | null;
    assignee?: UpdateTicketRequestAssignee.Raw | null;
    secondary_assignee?: UpdateTicketRequestSecondaryAssignee.Raw | null;
    subscribers?: TicketSubscriberRequest.Raw[] | null;
  }
}
