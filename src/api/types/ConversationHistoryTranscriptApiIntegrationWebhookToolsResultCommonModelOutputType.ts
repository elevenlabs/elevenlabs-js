import * as core from '../../core';

export const ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType = {
  ApiIntegrationWebhook: 'api_integration_webhook',
} as const;

export type ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType =
  (typeof ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType)[keyof typeof ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType];

export const conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType
> = core.serialization.stringLiteral('api_integration_webhook');
