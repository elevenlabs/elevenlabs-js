import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSubscribersChangedEventResponseAuthorRequest,
  ticketSubscribersChangedEventResponseAuthorResponse,
} from '../../api/types/TicketSubscribersChangedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';

export const TicketSubscribersChangedEventResponseAuthor: core.serialization.Schema<
  TicketSubscribersChangedEventResponseAuthor.Raw,
  ElevenLabs.TicketSubscribersChangedEventResponseAuthor
> = ticketSubscribersChangedEventResponseAuthorResponse;

export declare namespace TicketSubscribersChangedEventResponseAuthor {
  export type Raw =
    | TicketSubscribersChangedEventResponseAuthor.Requester
    | TicketSubscribersChangedEventResponseAuthor.AiAgent
    | TicketSubscribersChangedEventResponseAuthor.HumanAgent;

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
