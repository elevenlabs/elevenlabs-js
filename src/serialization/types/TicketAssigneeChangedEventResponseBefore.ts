import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketAssigneeChangedEventResponseBeforeRequest,
  ticketAssigneeChangedEventResponseBeforeResponse,
} from '../../api/types/TicketAssigneeChangedEventResponseBefore';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const TicketAssigneeChangedEventResponseBefore: core.serialization.Schema<
  TicketAssigneeChangedEventResponseBefore.Raw,
  ElevenLabs.TicketAssigneeChangedEventResponseBefore
> = ticketAssigneeChangedEventResponseBeforeResponse;

export declare namespace TicketAssigneeChangedEventResponseBefore {
  export type Raw =
    | TicketAssigneeChangedEventResponseBefore.AiAgent
    | TicketAssigneeChangedEventResponseBefore.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
