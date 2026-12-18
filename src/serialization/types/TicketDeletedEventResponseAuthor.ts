import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketDeletedEventResponseAuthorRequest,
  ticketDeletedEventResponseAuthorResponse,
} from '../../api/types/TicketDeletedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';
import type { TicketEventThirdPartyAuthorResponse as _TicketEventThirdPartyAuthorResponse } from './TicketEventThirdPartyAuthorResponse';

export const TicketDeletedEventResponseAuthor: core.serialization.Schema<
  TicketDeletedEventResponseAuthor.Raw,
  ElevenLabs.TicketDeletedEventResponseAuthor
> = ticketDeletedEventResponseAuthorResponse;

export declare namespace TicketDeletedEventResponseAuthor {
  export type Raw =
    | TicketDeletedEventResponseAuthor.Requester
    | TicketDeletedEventResponseAuthor.ThirdParty
    | TicketDeletedEventResponseAuthor.AiAgent
    | TicketDeletedEventResponseAuthor.HumanAgent;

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
