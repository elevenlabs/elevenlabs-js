import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketStatusChangedEventResponseAuthorRequest,
  ticketStatusChangedEventResponseAuthorResponse,
} from '../../api/types/TicketStatusChangedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';
import type { TicketEventThirdPartyAuthorResponse as _TicketEventThirdPartyAuthorResponse } from './TicketEventThirdPartyAuthorResponse';

export const TicketStatusChangedEventResponseAuthor: core.serialization.Schema<
  TicketStatusChangedEventResponseAuthor.Raw,
  ElevenLabs.TicketStatusChangedEventResponseAuthor
> = ticketStatusChangedEventResponseAuthorResponse;

export declare namespace TicketStatusChangedEventResponseAuthor {
  export type Raw =
    | TicketStatusChangedEventResponseAuthor.Requester
    | TicketStatusChangedEventResponseAuthor.ThirdParty
    | TicketStatusChangedEventResponseAuthor.AiAgent
    | TicketStatusChangedEventResponseAuthor.HumanAgent;

  export interface Requester extends _TicketEventRequesterAuthorResponse.Raw {
    type: 'requester';
  }
  export interface ThirdParty extends _TicketEventThirdPartyAuthorResponse.Raw {
    type: 'third_party';
  }
  export interface AiAgent extends _TicketEventAiAgentAuthorResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketEventHumanAgentAuthorResponse.Raw {
    type: 'human_agent';
  }
}
