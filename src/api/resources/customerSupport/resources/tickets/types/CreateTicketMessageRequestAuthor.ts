import * as core from '../../../../../../core';
import {
  TicketRequesterAuthorRequest as _TicketRequesterAuthorRequest,
  ticketRequesterAuthorRequest,
} from '../../../../../types/TicketRequesterAuthorRequest';
import {
  TicketHumanAgentAuthorRequest as _TicketHumanAgentAuthorRequest,
  ticketHumanAgentAuthorRequest,
} from '../../../../../types/TicketHumanAgentAuthorRequest';

export type CreateTicketMessageRequestAuthor =
  | CreateTicketMessageRequestAuthor.Requester
  | CreateTicketMessageRequestAuthor.HumanAgent;

export namespace CreateTicketMessageRequestAuthor {
  export interface Requester extends _TicketRequesterAuthorRequest {
    type: 'requester';
  }
  export interface HumanAgent extends _TicketHumanAgentAuthorRequest {
    type: 'human_agent';
  }
}

export const createTicketMessageRequestAuthor: core.serialization.Schema<
  any,
  CreateTicketMessageRequestAuthor
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  requester: core.serialization.lazyObject(
    () => ticketRequesterAuthorRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAuthorRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const createTicketMessageRequestAuthorResponse = createTicketMessageRequestAuthor;
export const createTicketMessageRequestAuthorRequest = createTicketMessageRequestAuthor;
