import * as core from '../../core';
import {
  TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse,
  ticketAiAgentAssigneeResponse,
} from './TicketAiAgentAssigneeResponse';
import {
  TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse,
  ticketHumanAgentAssigneeResponse,
} from './TicketHumanAgentAssigneeResponse';

export type TicketAssigneeChangedEventResponseBefore =
  | TicketAssigneeChangedEventResponseBefore.AiAgent
  | TicketAssigneeChangedEventResponseBefore.HumanAgent;

export namespace TicketAssigneeChangedEventResponseBefore {
  export interface AiAgent extends _TicketAiAgentAssigneeResponse {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse {
    type: 'human_agent';
  }
}

export const ticketAssigneeChangedEventResponseBefore: core.serialization.Schema<
  any,
  TicketAssigneeChangedEventResponseBefore
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  ai_agent: core.serialization.lazyObject(
    () => ticketAiAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const ticketAssigneeChangedEventResponseBeforeResponse =
  ticketAssigneeChangedEventResponseBefore;
export const ticketAssigneeChangedEventResponseBeforeRequest =
  ticketAssigneeChangedEventResponseBefore;
