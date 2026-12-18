import * as core from '../../core';
import {
  TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse,
  ticketEventRequesterAuthorResponse,
} from './TicketEventRequesterAuthorResponse';
import {
  TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse,
  ticketEventAiAgentAuthorResponse,
} from './TicketEventAiAgentAuthorResponse';
import {
  TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse,
  ticketEventHumanAgentAuthorResponse,
} from './TicketEventHumanAgentAuthorResponse';

export type TicketCreatedEventResponseAuthor =
  | TicketCreatedEventResponseAuthor.Requester
  | TicketCreatedEventResponseAuthor.AiAgent
  | TicketCreatedEventResponseAuthor.HumanAgent;

export namespace TicketCreatedEventResponseAuthor {
  export interface Requester extends _TicketEventRequesterAuthorResponse {
    type: 'requester';
  }
  export interface AiAgent extends _TicketEventAiAgentAuthorResponse {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketEventHumanAgentAuthorResponse {
    type: 'human_agent';
  }
}

export const ticketCreatedEventResponseAuthor: core.serialization.Schema<
  any,
  TicketCreatedEventResponseAuthor
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  requester: core.serialization.lazyObject(
    () =>
      ticketEventRequesterAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  ai_agent: core.serialization.lazyObject(
    () => ticketEventAiAgentAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () =>
      ticketEventHumanAgentAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const ticketCreatedEventResponseAuthorResponse = ticketCreatedEventResponseAuthor;
export const ticketCreatedEventResponseAuthorRequest = ticketCreatedEventResponseAuthor;
