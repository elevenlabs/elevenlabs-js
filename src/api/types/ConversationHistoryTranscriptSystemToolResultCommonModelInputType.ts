import * as core from '../../core';

export const ConversationHistoryTranscriptSystemToolResultCommonModelInputType = {
  System: 'system',
} as const;

export type ConversationHistoryTranscriptSystemToolResultCommonModelInputType =
  (typeof ConversationHistoryTranscriptSystemToolResultCommonModelInputType)[keyof typeof ConversationHistoryTranscriptSystemToolResultCommonModelInputType];

export const conversationHistoryTranscriptSystemToolResultCommonModelInputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptSystemToolResultCommonModelInputType
> = core.serialization.stringLiteral('system');
