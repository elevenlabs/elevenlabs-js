import * as core from '../../core';

export const ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType = {
  ApiIntegrationWebhook: 'api_integration_webhook',
} as const;

export type ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType =
  (typeof ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType)[keyof typeof ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType];

export const conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType
> = core.serialization.stringLiteral('api_integration_webhook');
