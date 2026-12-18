import * as core from '../../../../../../core';
import {
  TicketAiAgentAssigneeRequest as _TicketAiAgentAssigneeRequest,
  ticketAiAgentAssigneeRequest,
} from '../../../../../types/TicketAiAgentAssigneeRequest';
import {
  TicketHumanAgentAssigneeRequest as _TicketHumanAgentAssigneeRequest,
  ticketHumanAgentAssigneeRequest,
} from '../../../../../types/TicketHumanAgentAssigneeRequest';

export type UpdateTicketRequestAssignee =
  | UpdateTicketRequestAssignee.AiAgent
  | UpdateTicketRequestAssignee.HumanAgent;

export namespace UpdateTicketRequestAssignee {
  export interface AiAgent extends _TicketAiAgentAssigneeRequest {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeRequest {
    type: 'human_agent';
  }
}

export const updateTicketRequestAssignee: core.serialization.Schema<
  any,
  UpdateTicketRequestAssignee
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  ai_agent: core.serialization.lazyObject(
    () => ticketAiAgentAssigneeRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAssigneeRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const updateTicketRequestAssigneeResponse = updateTicketRequestAssignee;
export const updateTicketRequestAssigneeRequest = updateTicketRequestAssignee;
