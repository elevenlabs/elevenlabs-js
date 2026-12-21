import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketListItemResponseAssigneeRequest,
  ticketListItemResponseAssigneeResponse,
} from '../../api/types/TicketListItemResponseAssignee';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const TicketListItemResponseAssignee: core.serialization.Schema<
  TicketListItemResponseAssignee.Raw,
  ElevenLabs.TicketListItemResponseAssignee
> = ticketListItemResponseAssigneeResponse;

export declare namespace TicketListItemResponseAssignee {
  export type Raw =
    | TicketListItemResponseAssignee.AiAgent
    | TicketListItemResponseAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
