import * as core from '../../../../../../core';
import {
  TicketRequesterAuthorRequest as _TicketRequesterAuthorRequest,
  ticketRequesterAuthorRequest,
} from '../../../../../types/TicketRequesterAuthorRequest';
import {
  TicketHumanAgentAuthorRequest as _TicketHumanAgentAuthorRequest,
  ticketHumanAgentAuthorRequest,
} from '../../../../../types/TicketHumanAgentAuthorRequest';

export type CreateTicketRequestAuthor =
  | CreateTicketRequestAuthor.Requester
  | CreateTicketRequestAuthor.HumanAgent;

export namespace CreateTicketRequestAuthor {
  export interface Requester extends _TicketRequesterAuthorRequest {
    type: 'requester';
  }
  export interface HumanAgent extends _TicketHumanAgentAuthorRequest {
    type: 'human_agent';
  }
}

export const createTicketRequestAuthor: core.serialization.Schema<any, CreateTicketRequestAuthor> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    requester: core.serialization.lazyObject(
      () => ticketRequesterAuthorRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    human_agent: core.serialization.lazyObject(
      () => ticketHumanAgentAuthorRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const createTicketRequestAuthorResponse = createTicketRequestAuthor;
export const createTicketRequestAuthorRequest = createTicketRequestAuthor;
