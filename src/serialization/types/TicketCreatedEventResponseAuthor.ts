import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketCreatedEventResponseAuthorRequest,
  ticketCreatedEventResponseAuthorResponse,
} from '../../api/types/TicketCreatedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';
import type { TicketEventThirdPartyAuthorResponse as _TicketEventThirdPartyAuthorResponse } from './TicketEventThirdPartyAuthorResponse';

export const TicketCreatedEventResponseAuthor: core.serialization.Schema<
  TicketCreatedEventResponseAuthor.Raw,
  ElevenLabs.TicketCreatedEventResponseAuthor
> = ticketCreatedEventResponseAuthorResponse;

export declare namespace TicketCreatedEventResponseAuthor {
  export type Raw =
    | TicketCreatedEventResponseAuthor.Requester
    | TicketCreatedEventResponseAuthor.ThirdParty
    | TicketCreatedEventResponseAuthor.AiAgent
    | TicketCreatedEventResponseAuthor.HumanAgent;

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
