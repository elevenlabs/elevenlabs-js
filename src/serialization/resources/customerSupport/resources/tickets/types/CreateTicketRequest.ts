import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketRequestRequest,
  createTicketRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketRequest';
import type { TicketPriority } from '../../../../../types/TicketPriority';
import type { TicketSubscriberRequest } from '../../../../../types/TicketSubscriberRequest';
import type { CreateTicketRequestAssignee } from './CreateTicketRequestAssignee';
import type { CreateTicketRequestAuthor } from './CreateTicketRequestAuthor';
import type { CreateTicketRequestRequester } from './CreateTicketRequestRequester';
import type { CreateTicketRequestSecondaryAssignee } from './CreateTicketRequestSecondaryAssignee';

export const CreateTicketRequest: core.serialization.Schema<
  CreateTicketRequest.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketRequest
> = createTicketRequestResponse;

export declare namespace CreateTicketRequest {
  export interface Raw {
    requester: CreateTicketRequestRequester.Raw | null;
    author: CreateTicketRequestAuthor.Raw;
    subject: string;
    description?: string | null;
    priority?: TicketPriority.Raw | null;
    deadline_at_unix_secs?: number | null;
    tag_ids?: string[] | null;
    assignee?: CreateTicketRequestAssignee.Raw | null;
    secondary_assignee?: CreateTicketRequestSecondaryAssignee.Raw | null;
    subscribers?: TicketSubscriberRequest.Raw[] | null;
  }
}
