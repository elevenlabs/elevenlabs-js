import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSecondaryAssigneeChangedEventResponseAfterRequest,
  ticketSecondaryAssigneeChangedEventResponseAfterResponse,
} from '../../api/types/TicketSecondaryAssigneeChangedEventResponseAfter';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const TicketSecondaryAssigneeChangedEventResponseAfter: core.serialization.Schema<
  TicketSecondaryAssigneeChangedEventResponseAfter.Raw,
  ElevenLabs.TicketSecondaryAssigneeChangedEventResponseAfter
> = ticketSecondaryAssigneeChangedEventResponseAfterResponse;

export declare namespace TicketSecondaryAssigneeChangedEventResponseAfter {
  export type Raw =
    | TicketSecondaryAssigneeChangedEventResponseAfter.AiAgent
    | TicketSecondaryAssigneeChangedEventResponseAfter.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
