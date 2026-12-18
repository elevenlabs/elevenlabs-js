import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketDeletedEventResponseAuthorRequest,
  ticketDeletedEventResponseAuthorResponse,
} from '../../api/types/TicketDeletedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';

export const TicketDeletedEventResponseAuthor: core.serialization.Schema<
  TicketDeletedEventResponseAuthor.Raw,
  ElevenLabs.TicketDeletedEventResponseAuthor
> = ticketDeletedEventResponseAuthorResponse;

export declare namespace TicketDeletedEventResponseAuthor {
  export type Raw =
    | TicketDeletedEventResponseAuthor.Requester
    | TicketDeletedEventResponseAuthor.AiAgent
    | TicketDeletedEventResponseAuthor.HumanAgent;

  export interface Requester extends _TicketEventRequesterAuthorResponse.Raw {
    type: 'requester';
  }
  export interface AiAgent extends _TicketEventAiAgentAuthorResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketEventHumanAgentAuthorResponse.Raw {
    type: 'human_agent';
  }
}
