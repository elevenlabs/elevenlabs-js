import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTicketResponseSecondaryAssigneeRequest,
  getTicketResponseSecondaryAssigneeResponse,
} from '../../api/types/GetTicketResponseSecondaryAssignee';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const GetTicketResponseSecondaryAssignee: core.serialization.Schema<
  GetTicketResponseSecondaryAssignee.Raw,
  ElevenLabs.GetTicketResponseSecondaryAssignee
> = getTicketResponseSecondaryAssigneeResponse;

export declare namespace GetTicketResponseSecondaryAssignee {
  export type Raw =
    | GetTicketResponseSecondaryAssignee.AiAgent
    | GetTicketResponseSecondaryAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
