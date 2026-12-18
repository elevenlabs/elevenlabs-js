import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTicketRequestAssigneeRequest,
  updateTicketRequestAssigneeResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/UpdateTicketRequestAssignee';
import type { TicketAiAgentAssigneeRequest as _TicketAiAgentAssigneeRequest } from '../../../../../types/TicketAiAgentAssigneeRequest';
import type { TicketHumanAgentAssigneeRequest as _TicketHumanAgentAssigneeRequest } from '../../../../../types/TicketHumanAgentAssigneeRequest';

export const UpdateTicketRequestAssignee: core.serialization.Schema<
  UpdateTicketRequestAssignee.Raw,
  ElevenLabs.customerSupport.tickets.UpdateTicketRequestAssignee
> = updateTicketRequestAssigneeResponse;

export declare namespace UpdateTicketRequestAssignee {
  export type Raw = UpdateTicketRequestAssignee.AiAgent | UpdateTicketRequestAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeRequest.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeRequest.Raw {
    type: 'human_agent';
  }
}
