import * as core from '../../core';

export const ConversationProduct = {
  Agents: 'agents',
  SpeechEngine: 'speech_engine',
} as const;

export type ConversationProduct = (typeof ConversationProduct)[keyof typeof ConversationProduct];

export const conversationProduct: core.serialization.Schema<any, ConversationProduct> =
  core.serialization.enum_(['agents', 'speech_engine']);
