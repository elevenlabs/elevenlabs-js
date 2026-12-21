import * as core from '../../core';
import {
  TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse,
  ticketAiAgentAssigneeResponse,
} from './TicketAiAgentAssigneeResponse';
import {
  TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse,
  ticketHumanAgentAssigneeResponse,
} from './TicketHumanAgentAssigneeResponse';

export type TicketAssigneeChangedEventResponseAfter =
  | TicketAssigneeChangedEventResponseAfter.AiAgent
  | TicketAssigneeChangedEventResponseAfter.HumanAgent;

export namespace TicketAssigneeChangedEventResponseAfter {
  export interface AiAgent extends _TicketAiAgentAssigneeResponse {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse {
    type: 'human_agent';
  }
}

export const ticketAssigneeChangedEventResponseAfter: core.serialization.Schema<
  any,
  TicketAssigneeChangedEventResponseAfter
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  ai_agent: core.serialization.lazyObject(
    () => ticketAiAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const ticketAssigneeChangedEventResponseAfterResponse =
  ticketAssigneeChangedEventResponseAfter;
export const ticketAssigneeChangedEventResponseAfterRequest =
  ticketAssigneeChangedEventResponseAfter;
