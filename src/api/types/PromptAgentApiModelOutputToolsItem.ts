import * as core from '../../core';
import {
  WebhookToolConfigOutput as _WebhookToolConfigOutput,
  webhookToolConfigOutput,
} from './WebhookToolConfigOutput';
import {
  ClientToolConfigOutput as _ClientToolConfigOutput,
  clientToolConfigOutput,
} from './ClientToolConfigOutput';
import {
  SystemToolConfigOutput as _SystemToolConfigOutput,
  systemToolConfigOutput,
} from './SystemToolConfigOutput';
import {
  McpToolConfigOutput as _McpToolConfigOutput,
  mcpToolConfigOutput,
} from './McpToolConfigOutput';
import {
  ApiIntegrationWebhookToolConfigOutput as _ApiIntegrationWebhookToolConfigOutput,
  apiIntegrationWebhookToolConfigOutput,
} from './ApiIntegrationWebhookToolConfigOutput';

/**
 * The type of tool
 */
export type PromptAgentApiModelOutputToolsItem =
  | PromptAgentApiModelOutputToolsItem.Webhook
  | PromptAgentApiModelOutputToolsItem.Client
  | PromptAgentApiModelOutputToolsItem.System
  | PromptAgentApiModelOutputToolsItem.Mcp
  | PromptAgentApiModelOutputToolsItem.ApiIntegrationWebhook
  | PromptAgentApiModelOutputToolsItem.Smb;

export namespace PromptAgentApiModelOutputToolsItem {
  export interface Webhook extends _WebhookToolConfigOutput {
    type: 'webhook';
  }
  export interface Client extends _ClientToolConfigOutput {
    type: 'client';
  }
  export interface System extends _SystemToolConfigOutput {
    type: 'system';
  }
  export interface Mcp extends _McpToolConfigOutput {
    type: 'mcp';
  }
  export interface ApiIntegrationWebhook extends _ApiIntegrationWebhookToolConfigOutput {
    type: 'api_integration_webhook';
  }
  export interface Smb {
    type: 'smb';
    value?: unknown;
  }
}

export const promptAgentApiModelOutputToolsItem: core.serialization.Schema<
  any,
  PromptAgentApiModelOutputToolsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () => webhookToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  client: core.serialization.lazyObject(
    () => clientToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => systemToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mcp: core.serialization.lazyObject(
    () => mcpToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  api_integration_webhook: core.serialization.lazyObject(
    () =>
      apiIntegrationWebhookToolConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  smb: core.serialization.object({ value: core.serialization.unknown() }),
});
export const promptAgentApiModelOutputToolsItemResponse = promptAgentApiModelOutputToolsItem;
export const promptAgentApiModelOutputToolsItemRequest = promptAgentApiModelOutputToolsItem;
