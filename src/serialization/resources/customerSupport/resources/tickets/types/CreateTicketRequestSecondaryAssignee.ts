import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketRequestSecondaryAssigneeRequest,
  createTicketRequestSecondaryAssigneeResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketRequestSecondaryAssignee';
import type { TicketAiAgentAssigneeRequest as _TicketAiAgentAssigneeRequest } from '../../../../../types/TicketAiAgentAssigneeRequest';
import type { TicketHumanAgentAssigneeRequest as _TicketHumanAgentAssigneeRequest } from '../../../../../types/TicketHumanAgentAssigneeRequest';

export const CreateTicketRequestSecondaryAssignee: core.serialization.Schema<
  CreateTicketRequestSecondaryAssignee.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketRequestSecondaryAssignee
> = createTicketRequestSecondaryAssigneeResponse;

export declare namespace CreateTicketRequestSecondaryAssignee {
  export type Raw =
    | CreateTicketRequestSecondaryAssignee.AiAgent
    | CreateTicketRequestSecondaryAssignee.HumanAgent;

  export interface AiAgent extends _TicketAiAgentAssigneeRequest.Raw {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeRequest.Raw {
    type: 'human_agent';
  }
}
