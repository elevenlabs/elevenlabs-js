import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketMessageRequestRequest,
  createTicketMessageRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketMessageRequest';
import type { TicketEventVisibility } from '../../../../../types/TicketEventVisibility';
import type { TicketStatus } from '../../../../../types/TicketStatus';
import type { CreateTicketMessageRequestAuthor } from './CreateTicketMessageRequestAuthor';

export const CreateTicketMessageRequest: core.serialization.Schema<
  CreateTicketMessageRequest.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketMessageRequest
> = createTicketMessageRequestResponse;

export declare namespace CreateTicketMessageRequest {
  export interface Raw {
    author: CreateTicketMessageRequestAuthor.Raw;
    body: string;
    visibility: TicketEventVisibility.Raw;
    status?: TicketStatus.Raw | null;
  }
}
