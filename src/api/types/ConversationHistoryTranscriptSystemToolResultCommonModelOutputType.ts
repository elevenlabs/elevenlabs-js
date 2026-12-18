import * as core from '../../core';

export const ConversationHistoryTranscriptSystemToolResultCommonModelOutputType = {
  System: 'system',
} as const;

export type ConversationHistoryTranscriptSystemToolResultCommonModelOutputType =
  (typeof ConversationHistoryTranscriptSystemToolResultCommonModelOutputType)[keyof typeof ConversationHistoryTranscriptSystemToolResultCommonModelOutputType];

export const conversationHistoryTranscriptSystemToolResultCommonModelOutputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptSystemToolResultCommonModelOutputType
> = core.serialization.stringLiteral('system');
