import * as core from '../../core';

export const TicketEventAiAgentAuthorResponseType = {
  AiAgent: 'ai_agent',
} as const;

export type TicketEventAiAgentAuthorResponseType =
  (typeof TicketEventAiAgentAuthorResponseType)[keyof typeof TicketEventAiAgentAuthorResponseType];

export const ticketEventAiAgentAuthorResponseType: core.serialization.Schema<
  any,
  TicketEventAiAgentAuthorResponseType
> = core.serialization.stringLiteral('ai_agent');
