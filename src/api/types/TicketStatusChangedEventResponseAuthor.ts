import * as core from '../../core';
import {
  TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse,
  ticketEventRequesterAuthorResponse,
} from './TicketEventRequesterAuthorResponse';
import {
  TicketEventThirdPartyAuthorResponse as _TicketEventThirdPartyAuthorResponse,
  ticketEventThirdPartyAuthorResponse,
} from './TicketEventThirdPartyAuthorResponse';
import {
  TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse,
  ticketEventAiAgentAuthorResponse,
} from './TicketEventAiAgentAuthorResponse';
import {
  TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse,
  ticketEventHumanAgentAuthorResponse,
} from './TicketEventHumanAgentAuthorResponse';

export type TicketStatusChangedEventResponseAuthor =
  | TicketStatusChangedEventResponseAuthor.Requester
  | TicketStatusChangedEventResponseAuthor.ThirdParty
  | TicketStatusChangedEventResponseAuthor.AiAgent
  | TicketStatusChangedEventResponseAuthor.HumanAgent;

export namespace TicketStatusChangedEventResponseAuthor {
  export interface Requester extends _TicketEventRequesterAuthorResponse {
    type: 'requester';
  }
  export interface ThirdParty extends _TicketEventThirdPartyAuthorResponse {
    type: 'third_party';
  }
  export interface AiAgent extends _TicketEventAiAgentAuthorResponse {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketEventHumanAgentAuthorResponse {
    type: 'human_agent';
  }
}

export const ticketStatusChangedEventResponseAuthor: core.serialization.Schema<
  any,
  TicketStatusChangedEventResponseAuthor
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  requester: core.serialization.lazyObject(
    () =>
      ticketEventRequesterAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  third_party: core.serialization.lazyObject(
    () =>
      ticketEventThirdPartyAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  ai_agent: core.serialization.lazyObject(
    () => ticketEventAiAgentAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () =>
      ticketEventHumanAgentAuthorResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const ticketStatusChangedEventResponseAuthorResponse =
  ticketStatusChangedEventResponseAuthor;
export const ticketStatusChangedEventResponseAuthorRequest = ticketStatusChangedEventResponseAuthor;
