import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getTicketResponseAssigneeRequest,
  getTicketResponseAssigneeResponse,
} from '../../api/types/GetTicketResponseAssignee';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const GetTicketResponseAssignee: core.serialization.Schema<
  GetTicketResponseAssignee.Raw,
  ElevenLabs.GetTicketResponseAssignee
> = getTicketResponseAssigneeResponse;

export declare namespace GetTicketResponseAssignee {
  export type Raw = GetTicketResponseAssignee.AiAgent | GetTicketResponseAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
