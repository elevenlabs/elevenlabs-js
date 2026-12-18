import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketRequestAuthorRequest,
  createTicketRequestAuthorResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketRequestAuthor';
import type { TicketHumanAgentAuthorRequest as _TicketHumanAgentAuthorRequest } from '../../../../../types/TicketHumanAgentAuthorRequest';
import type { TicketRequesterAuthorRequest as _TicketRequesterAuthorRequest } from '../../../../../types/TicketRequesterAuthorRequest';

export const CreateTicketRequestAuthor: core.serialization.Schema<
  CreateTicketRequestAuthor.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketRequestAuthor
> = createTicketRequestAuthorResponse;

export declare namespace CreateTicketRequestAuthor {
  export type Raw = CreateTicketRequestAuthor.Requester | CreateTicketRequestAuthor.HumanAgent;

  export interface Requester extends _TicketRequesterAuthorRequest.Raw {
    type: 'requester';
  }
  export interface HumanAgent extends _TicketHumanAgentAuthorRequest.Raw {
    type: 'human_agent';
  }
}
