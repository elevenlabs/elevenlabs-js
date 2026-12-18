import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSecondaryAssigneeChangedEventResponseAuthorRequest,
  ticketSecondaryAssigneeChangedEventResponseAuthorResponse,
} from '../../api/types/TicketSecondaryAssigneeChangedEventResponseAuthor';
import type { TicketEventAiAgentAuthorResponse as _TicketEventAiAgentAuthorResponse } from './TicketEventAiAgentAuthorResponse';
import type { TicketEventHumanAgentAuthorResponse as _TicketEventHumanAgentAuthorResponse } from './TicketEventHumanAgentAuthorResponse';
import type { TicketEventRequesterAuthorResponse as _TicketEventRequesterAuthorResponse } from './TicketEventRequesterAuthorResponse';

export const TicketSecondaryAssigneeChangedEventResponseAuthor: core.serialization.Schema<
  TicketSecondaryAssigneeChangedEventResponseAuthor.Raw,
  ElevenLabs.TicketSecondaryAssigneeChangedEventResponseAuthor
> = ticketSecondaryAssigneeChangedEventResponseAuthorResponse;

export declare namespace TicketSecondaryAssigneeChangedEventResponseAuthor {
  export type Raw =
    | TicketSecondaryAssigneeChangedEventResponseAuthor.Requester
    | TicketSecondaryAssigneeChangedEventResponseAuthor.AiAgent
    | TicketSecondaryAssigneeChangedEventResponseAuthor.HumanAgent;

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
