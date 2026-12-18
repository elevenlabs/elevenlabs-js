import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketMessageRequestAuthorRequest,
  createTicketMessageRequestAuthorResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketMessageRequestAuthor';
import type { TicketHumanAgentAuthorRequest as _TicketHumanAgentAuthorRequest } from '../../../../../types/TicketHumanAgentAuthorRequest';
import type { TicketRequesterAuthorRequest as _TicketRequesterAuthorRequest } from '../../../../../types/TicketRequesterAuthorRequest';

export const CreateTicketMessageRequestAuthor: core.serialization.Schema<
  CreateTicketMessageRequestAuthor.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketMessageRequestAuthor
> = createTicketMessageRequestAuthorResponse;

export declare namespace CreateTicketMessageRequestAuthor {
  export type Raw =
    | CreateTicketMessageRequestAuthor.Requester
    | CreateTicketMessageRequestAuthor.HumanAgent;

  export interface Requester extends _TicketRequesterAuthorRequest.Raw {
    type: 'requester';
  }
  export interface HumanAgent extends _TicketHumanAgentAuthorRequest.Raw {
    type: 'human_agent';
  }
}
