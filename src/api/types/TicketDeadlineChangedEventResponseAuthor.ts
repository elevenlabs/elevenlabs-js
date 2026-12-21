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

export type TicketDeadlineChangedEventResponseAuthor =
  | TicketDeadlineChangedEventResponseAuthor.Requester
  | TicketDeadlineChangedEventResponseAuthor.ThirdParty
  | TicketDeadlineChangedEventResponseAuthor.AiAgent
  | TicketDeadlineChangedEventResponseAuthor.HumanAgent;

export namespace TicketDeadlineChangedEventResponseAuthor {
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

export const ticketDeadlineChangedEventResponseAuthor: core.serialization.Schema<
  any,
  TicketDeadlineChangedEventResponseAuthor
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
export const ticketDeadlineChangedEventResponseAuthorResponse =
  ticketDeadlineChangedEventResponseAuthor;
export const ticketDeadlineChangedEventResponseAuthorRequest =
  ticketDeadlineChangedEventResponseAuthor;
