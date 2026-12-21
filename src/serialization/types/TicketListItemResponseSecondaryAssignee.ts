import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketListItemResponseSecondaryAssigneeRequest,
  ticketListItemResponseSecondaryAssigneeResponse,
} from '../../api/types/TicketListItemResponseSecondaryAssignee';
import type { TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse } from './TicketAiAgentAssigneeResponse';
import type { TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse } from './TicketHumanAgentAssigneeResponse';

export const TicketListItemResponseSecondaryAssignee: core.serialization.Schema<
  TicketListItemResponseSecondaryAssignee.Raw,
  ElevenLabs.TicketListItemResponseSecondaryAssignee
> = ticketListItemResponseSecondaryAssigneeResponse;

export declare namespace TicketListItemResponseSecondaryAssignee {
  export type Raw =
    | TicketListItemResponseSecondaryAssignee.AiAgent
    | TicketListItemResponseSecondaryAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeResponse.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse.Raw {
    type: 'human_agent';
  }
}
