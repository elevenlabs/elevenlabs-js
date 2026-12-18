import * as core from '../../core';

export const ReferencedToolCommonModelType = {
  System: 'system',
  Webhook: 'webhook',
  Client: 'client',
  Workflow: 'workflow',
  ApiIntegrationWebhook: 'api_integration_webhook',
  Mcp: 'mcp',
  Code: 'code',
} as const;

export type ReferencedToolCommonModelType =
  (typeof ReferencedToolCommonModelType)[keyof typeof ReferencedToolCommonModelType];

export const referencedToolCommonModelType: core.serialization.Schema<
  any,
  ReferencedToolCommonModelType
> = core.serialization.enum_([
  'system',
  'webhook',
  'client',
  'workflow',
  'api_integration_webhook',
  'mcp',
  'code',
]);
