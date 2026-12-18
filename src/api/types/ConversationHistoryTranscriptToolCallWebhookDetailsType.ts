import * as core from '../../core';

export const ConversationHistoryTranscriptToolCallWebhookDetailsType = {
  Webhook: 'webhook',
} as const;

export type ConversationHistoryTranscriptToolCallWebhookDetailsType =
  (typeof ConversationHistoryTranscriptToolCallWebhookDetailsType)[keyof typeof ConversationHistoryTranscriptToolCallWebhookDetailsType];

export const conversationHistoryTranscriptToolCallWebhookDetailsType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallWebhookDetailsType
> = core.serialization.stringLiteral('webhook');
