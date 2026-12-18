import * as core from '../../core';

export const ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType = {
  ApiIntegrationWebhook: 'api_integration_webhook',
} as const;

export type ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType =
  (typeof ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType)[keyof typeof ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType];

export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType
> = core.serialization.stringLiteral('api_integration_webhook');
