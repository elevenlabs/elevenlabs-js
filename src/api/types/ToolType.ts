import * as core from '../../core';

export const ToolType = {
  System: 'system',
  Webhook: 'webhook',
  Client: 'client',
  Mcp: 'mcp',
  Workflow: 'workflow',
  ApiIntegrationWebhook: 'api_integration_webhook',
  Smb: 'smb',
} as const;

export type ToolType = (typeof ToolType)[keyof typeof ToolType];

export const toolType: core.serialization.Schema<any, ToolType> = core.serialization.enum_([
  'system',
  'webhook',
  'client',
  'mcp',
  'workflow',
  'api_integration_webhook',
  'smb',
]);
