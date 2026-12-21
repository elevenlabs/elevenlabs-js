import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketDeadlineChangedEventResponseAuthorRequest,
  ticketDeadlineChangedEventResponseAuthorResponse,
} from '../../api/types/TicketDeadlineChangedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';
import type { TicketEventThirdPartyAuthorResponse as _TicketEventThirdPartyAuthorResponse } from './TicketEventThirdPartyAuthorResponse';

export const TicketDeadlineChangedEventResponseAuthor: core.serialization.Schema<
  TicketDeadlineChangedEventResponseAuthor.Raw,
  ElevenLabs.TicketDeadlineChangedEventResponseAuthor
> = ticketDeadlineChangedEventResponseAuthorResponse;

export declare namespace TicketDeadlineChangedEventResponseAuthor {
  export type Raw =
    | TicketDeadlineChangedEventResponseAuthor.Requester
    | TicketDeadlineChangedEventResponseAuthor.ThirdParty
    | TicketDeadlineChangedEventResponseAuthor.AiAgent
    | TicketDeadlineChangedEventResponseAuthor.HumanAgent;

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
