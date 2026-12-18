import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketAssigneeChangedEventResponseAuthorRequest,
  ticketAssigneeChangedEventResponseAuthorResponse,
} from '../../api/types/TicketAssigneeChangedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';

export const TicketAssigneeChangedEventResponseAuthor: core.serialization.Schema<
  TicketAssigneeChangedEventResponseAuthor.Raw,
  ElevenLabs.TicketAssigneeChangedEventResponseAuthor
> = ticketAssigneeChangedEventResponseAuthorResponse;

export declare namespace TicketAssigneeChangedEventResponseAuthor {
  export type Raw =
    | TicketAssigneeChangedEventResponseAuthor.Requester
    | TicketAssigneeChangedEventResponseAuthor.AiAgent
    | TicketAssigneeChangedEventResponseAuthor.HumanAgent;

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
