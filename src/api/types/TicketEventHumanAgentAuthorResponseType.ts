import * as core from '../../core';

export const TicketEventHumanAgentAuthorResponseType = {
  HumanAgent: 'human_agent',
} as const;

export type TicketEventHumanAgentAuthorResponseType =
  (typeof TicketEventHumanAgentAuthorResponseType)[keyof typeof TicketEventHumanAgentAuthorResponseType];

export const ticketEventHumanAgentAuthorResponseType: core.serialization.Schema<
  any,
  TicketEventHumanAgentAuthorResponseType
> = core.serialization.stringLiteral('human_agent');
