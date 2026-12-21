import * as core from '../../core';

export const TicketHumanAgentAssigneeResponseType = {
  HumanAgent: 'human_agent',
} as const;

export type TicketHumanAgentAssigneeResponseType =
  (typeof TicketHumanAgentAssigneeResponseType)[keyof typeof TicketHumanAgentAssigneeResponseType];

export const ticketHumanAgentAssigneeResponseType: core.serialization.Schema<
  any,
  TicketHumanAgentAssigneeResponseType
> = core.serialization.stringLiteral('human_agent');
