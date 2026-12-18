import * as core from '../../core';

export const TicketAiAgentAssigneeResponseType = {
  AiAgent: 'ai_agent',
} as const;

export type TicketAiAgentAssigneeResponseType =
  (typeof TicketAiAgentAssigneeResponseType)[keyof typeof TicketAiAgentAssigneeResponseType];

export const ticketAiAgentAssigneeResponseType: core.serialization.Schema<
  any,
  TicketAiAgentAssigneeResponseType
> = core.serialization.stringLiteral('ai_agent');
