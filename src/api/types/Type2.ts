import * as core from '../../core';

export const Type2 = {
  AgentChatResponsePart: 'agent_chat_response_part',
} as const;

export type Type2 = (typeof Type2)[keyof typeof Type2];

export const type2: core.serialization.Schema<any, Type2> = core.serialization.stringLiteral(
  'agent_chat_response_part',
);
