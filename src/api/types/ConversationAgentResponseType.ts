import * as core from '../../core';

export const ConversationAgentResponseType = {
  AgentResponse: 'agent_response',
} as const;

export type ConversationAgentResponseType =
  (typeof ConversationAgentResponseType)[keyof typeof ConversationAgentResponseType];

export const conversationAgentResponseType: core.serialization.Schema<
  any,
  ConversationAgentResponseType
> = core.serialization.stringLiteral('agent_response');
