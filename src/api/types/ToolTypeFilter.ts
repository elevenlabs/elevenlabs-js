import * as core from '../../core';

export const ToolTypeFilter = {
  Webhook: 'webhook',
  Client: 'client',
  ApiIntegrationWebhook: 'api_integration_webhook',
} as const;

export type ToolTypeFilter = (typeof ToolTypeFilter)[keyof typeof ToolTypeFilter];

export const toolTypeFilter: core.serialization.Schema<any, ToolTypeFilter> =
  core.serialization.enum_(['webhook', 'client', 'api_integration_webhook']);
