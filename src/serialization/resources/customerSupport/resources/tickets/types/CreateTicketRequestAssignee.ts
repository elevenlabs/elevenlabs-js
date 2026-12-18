import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketRequestAssigneeRequest,
  createTicketRequestAssigneeResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketRequestAssignee';
import type { TicketAiAgentAssigneeRequest as _TicketAiAgentAssigneeRequest } from '../../../../../types/TicketAiAgentAssigneeRequest';
import type { TicketHumanAgentAssigneeRequest as _TicketHumanAgentAssigneeRequest } from '../../../../../types/TicketHumanAgentAssigneeRequest';

export const CreateTicketRequestAssignee: core.serialization.Schema<
  CreateTicketRequestAssignee.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketRequestAssignee
> = createTicketRequestAssigneeResponse;

export declare namespace CreateTicketRequestAssignee {
  export type Raw = CreateTicketRequestAssignee.AiAgent | CreateTicketRequestAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeRequest.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeRequest.Raw {
    type: 'human_agent';
  }
}
