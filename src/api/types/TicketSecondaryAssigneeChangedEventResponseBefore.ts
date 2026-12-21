import * as core from '../../core';
import {
  TicketAiAgentAssigneeResponse as _TicketAiAgentAssigneeResponse,
  ticketAiAgentAssigneeResponse,
} from './TicketAiAgentAssigneeResponse';
import {
  TicketHumanAgentAssigneeResponse as _TicketHumanAgentAssigneeResponse,
  ticketHumanAgentAssigneeResponse,
} from './TicketHumanAgentAssigneeResponse';

export type TicketSecondaryAssigneeChangedEventResponseBefore =
  | TicketSecondaryAssigneeChangedEventResponseBefore.AiAgent
  | TicketSecondaryAssigneeChangedEventResponseBefore.HumanAgent;

export namespace TicketSecondaryAssigneeChangedEventResponseBefore {
  export interface AiAgent extends _TicketAiAgentAssigneeResponse {
    type: 'ai_agent';
  }
  export interface HumanAgent extends _TicketHumanAgentAssigneeResponse {
    type: 'human_agent';
  }
}

export const ticketSecondaryAssigneeChangedEventResponseBefore: core.serialization.Schema<
  any,
  TicketSecondaryAssigneeChangedEventResponseBefore
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  ai_agent: core.serialization.lazyObject(
    () => ticketAiAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  human_agent: core.serialization.lazyObject(
    () => ticketHumanAgentAssigneeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const ticketSecondaryAssigneeChangedEventResponseBeforeResponse =
  ticketSecondaryAssigneeChangedEventResponseBefore;
export const ticketSecondaryAssigneeChangedEventResponseBeforeRequest =
  ticketSecondaryAssigneeChangedEventResponseBefore;
