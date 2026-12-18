import * as core from '../../core';

export const ConversationPongType = {
  Pong: 'pong',
} as const;

export type ConversationPongType = (typeof ConversationPongType)[keyof typeof ConversationPongType];

export const conversationPongType: core.serialization.Schema<any, ConversationPongType> =
  core.serialization.stringLiteral('pong');
