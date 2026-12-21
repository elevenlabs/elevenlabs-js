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

export type TicketTagIdsChangedEventResponseAuthor =
  | TicketTagIdsChangedEventResponseAuthor.Requester
  | TicketTagIdsChangedEventResponseAuthor.ThirdParty
  | TicketTagIdsChangedEventResponseAuthor.AiAgent
  | TicketTagIdsChangedEventResponseAuthor.HumanAgent;

export namespace TicketTagIdsChangedEventResponseAuthor {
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

export const ticketTagIdsChangedEventResponseAuthor: core.serialization.Schema<
  any,
  TicketTagIdsChangedEventResponseAuthor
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
export const ticketTagIdsChangedEventResponseAuthorResponse =
  ticketTagIdsChangedEventResponseAuthor;
export const ticketTagIdsChangedEventResponseAuthorRequest = ticketTagIdsChangedEventResponseAuthor;
