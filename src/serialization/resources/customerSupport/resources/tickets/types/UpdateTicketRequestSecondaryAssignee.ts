import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTicketRequestSecondaryAssigneeRequest,
  updateTicketRequestSecondaryAssigneeResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/UpdateTicketRequestSecondaryAssignee';
import type { TicketAiAgentAssigneeRequest as _TicketAiAgentAssigneeRequest } from '../../../../../types/TicketAiAgentAssigneeRequest';
import type { TicketHumanAgentAssigneeRequest as _TicketHumanAgentAssigneeRequest } from '../../../../../types/TicketHumanAgentAssigneeRequest';

export const UpdateTicketRequestSecondaryAssignee: core.serialization.Schema<
  UpdateTicketRequestSecondaryAssignee.Raw,
  ElevenLabs.customerSupport.tickets.UpdateTicketRequestSecondaryAssignee
> = updateTicketRequestSecondaryAssigneeResponse;

export declare namespace UpdateTicketRequestSecondaryAssignee {
  export type Raw =
    | UpdateTicketRequestSecondaryAssignee.AiAgent
    | UpdateTicketRequestSecondaryAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeRequest.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeRequest.Raw {
    type: 'human_agent';
  }
}
