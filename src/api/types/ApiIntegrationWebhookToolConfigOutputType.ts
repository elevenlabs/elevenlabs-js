import * as core from '../../core';

export const ApiIntegrationWebhookToolConfigOutputType = {
  ApiIntegrationWebhook: 'api_integration_webhook',
} as const;

export type ApiIntegrationWebhookToolConfigOutputType =
  (typeof ApiIntegrationWebhookToolConfigOutputType)[keyof typeof ApiIntegrationWebhookToolConfigOutputType];

export const apiIntegrationWebhookToolConfigOutputType: core.serialization.Schema<
  any,
  ApiIntegrationWebhookToolConfigOutputType
> = core.serialization.stringLiteral('api_integration_webhook');
