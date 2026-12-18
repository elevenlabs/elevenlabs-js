import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSecondaryAssigneeChangedEventResponseBeforeRequest,
  ticketSecondaryAssigneeChangedEventResponseBeforeResponse,
} from '../../api/types/TicketSecondaryAssigneeChangedEventResponseBefore';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const TicketSecondaryAssigneeChangedEventResponseBefore: core.serialization.Schema<
  TicketSecondaryAssigneeChangedEventResponseBefore.Raw,
  ElevenLabs.TicketSecondaryAssigneeChangedEventResponseBefore
> = ticketSecondaryAssigneeChangedEventResponseBeforeResponse;

export declare namespace TicketSecondaryAssigneeChangedEventResponseBefore {
  export type Raw =
    | TicketSecondaryAssigneeChangedEventResponseBefore.AiAgent
    | TicketSecondaryAssigneeChangedEventResponseBefore.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
