import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketAssigneeChangedEventResponseAfterRequest,
  ticketAssigneeChangedEventResponseAfterResponse,
} from '../../api/types/TicketAssigneeChangedEventResponseAfter';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const TicketAssigneeChangedEventResponseAfter: core.serialization.Schema<
  TicketAssigneeChangedEventResponseAfter.Raw,
  ElevenLabs.TicketAssigneeChangedEventResponseAfter
> = ticketAssigneeChangedEventResponseAfterResponse;

export declare namespace TicketAssigneeChangedEventResponseAfter {
  export type Raw =
    | TicketAssigneeChangedEventResponseAfter.AiAgent
    | TicketAssigneeChangedEventResponseAfter.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
