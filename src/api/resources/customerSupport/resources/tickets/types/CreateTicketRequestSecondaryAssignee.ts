import * as core from '../../../../../../core';
import {
  TicketAiAgentAssigneeRequest as _TicketAiAgentAssigneeRequest,
  ticketAiAgentAssigneeRequest,
} from '../../../../../types/TicketAiAgentAssigneeRequest';
import {
  TicketHumanAgentAssigneeRequest as _TicketHumanAgentAssigneeRequest,
  ticketHumanAgentAssigneeRequest,
} from '../../../../../types/TicketHumanAgentAssigneeRequest';

export type CreateTicketRequestSecondaryAssignee =
  | CreateTicketRequestSecondaryAssignee.AiAgent
  | CreateTicketRequestSecondaryAssignee.HumanAgent;

export namespace CreateTicketRequestSecondaryAssignee {
  export interface AiAgent extends _TicketAiAgentAssigneeRequest {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeRequest {
    type: 'human_agent';
  }
}

export const createTicketRequestSecondaryAssignee: core.serialization.Schema<
  any,
  CreateTicketRequestSecondaryAssignee
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  ai_agent: core.serialization.lazyObject(
    () => ticketAiAgentAssigneeRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAssigneeRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const createTicketRequestSecondaryAssigneeResponse = createTicketRequestSecondaryAssignee;
export const createTicketRequestSecondaryAssigneeRequest = createTicketRequestSecondaryAssignee;
