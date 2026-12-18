import * as core from '../../core';

export const ConversationHistoryTranscriptOtherToolsResultCommonModelType = {
  Client: 'client',
  Webhook: 'webhook',
  Mcp: 'mcp',
  Code: 'code',
} as const;

export type ConversationHistoryTranscriptOtherToolsResultCommonModelType =
  (typeof ConversationHistoryTranscriptOtherToolsResultCommonModelType)[keyof typeof ConversationHistoryTranscriptOtherToolsResultCommonModelType];

export const conversationHistoryTranscriptOtherToolsResultCommonModelType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptOtherToolsResultCommonModelType
> = core.serialization.enum_(['client', 'webhook', 'mcp', 'code']);
