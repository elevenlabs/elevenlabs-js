import * as core from '../../core';

export const ConversationAgentResponseAgentResponseEventResponseType = {
  Text: 'text',
  Voice: 'voice',
} as const;

export type ConversationAgentResponseAgentResponseEventResponseType =
  (typeof ConversationAgentResponseAgentResponseEventResponseType)[keyof typeof ConversationAgentResponseAgentResponseEventResponseType];

export const conversationAgentResponseAgentResponseEventResponseType: core.serialization.Schema<
  any,
  ConversationAgentResponseAgentResponseEventResponseType
> = core.serialization.enum_(['text', 'voice']);
