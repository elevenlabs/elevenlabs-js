import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketArchivedEventResponseAuthorRequest,
  ticketArchivedEventResponseAuthorResponse,
} from '../../api/types/TicketArchivedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';
import type { TicketEventThirdPartyAuthorResponse as _TicketEventThirdPartyAuthorResponse } from './TicketEventThirdPartyAuthorResponse';

export const TicketArchivedEventResponseAuthor: core.serialization.Schema<
  TicketArchivedEventResponseAuthor.Raw,
  ElevenLabs.TicketArchivedEventResponseAuthor
> = ticketArchivedEventResponseAuthorResponse;

export declare namespace TicketArchivedEventResponseAuthor {
  export type Raw =
    | TicketArchivedEventResponseAuthor.Requester
    | TicketArchivedEventResponseAuthor.ThirdParty
    | TicketArchivedEventResponseAuthor.AiAgent
    | TicketArchivedEventResponseAuthor.HumanAgent;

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
