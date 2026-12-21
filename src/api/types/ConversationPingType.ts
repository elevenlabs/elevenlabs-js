import * as core from '../../core';

export const ConversationPingType = {
  Ping: 'ping',
} as const;

export type ConversationPingType = (typeof ConversationPingType)[keyof typeof ConversationPingType];

export const conversationPingType: core.serialization.Schema<any, ConversationPingType> =
  core.serialization.stringLiteral('ping');
