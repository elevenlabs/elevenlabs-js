import * as core from '../../core';
import {
  TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse,
  ticketAiAgentAssigneeResponse,
} from './TicketAiAgentAssigneeResponse';
import {
  TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse,
  ticketHumanAgentAssigneeResponse,
} from './TicketHumanAgentAssigneeResponse';

export type TicketListItemResponseSecondaryAssignee =
  | TicketListItemResponseSecondaryAssignee.AiAgent
  | TicketListItemResponseSecondaryAssignee.HumanAgent;

export namespace TicketListItemResponseSecondaryAssignee {
  export interface AiAgent extends _TicketAiAgentAssigneeResponse {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse {
    type: 'human_agent';
  }
}

export const ticketListItemResponseSecondaryAssignee: core.serialization.Schema<
  any,
  TicketListItemResponseSecondaryAssignee
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  ai_agent: core.serialization.lazyObject(
    () => ticketAiAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const ticketListItemResponseSecondaryAssigneeResponse =
  ticketListItemResponseSecondaryAssignee;
export const ticketListItemResponseSecondaryAssigneeRequest =
  ticketListItemResponseSecondaryAssignee;
