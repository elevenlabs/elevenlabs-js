import * as core from '../../core';
import {
  WebhookToolConfigInput as _WebhookToolConfigInput,
  webhookToolConfigInput,
} from './WebhookToolConfigInput';
import {
  ClientToolConfigInput as _ClientToolConfigInput,
  clientToolConfigInput,
} from './ClientToolConfigInput';
import {
  SystemToolConfigInput as _SystemToolConfigInput,
  systemToolConfigInput,
} from './SystemToolConfigInput';
import {
  ApiIntegrationWebhookToolConfigInput as _ApiIntegrationWebhookToolConfigInput,
  apiIntegrationWebhookToolConfigInput,
} from './ApiIntegrationWebhookToolConfigInput';

/**
 * The type of tool
 */
export type PromptAgentApiModelWorkflowOverrideInputToolsItem =
  | PromptAgentApiModelWorkflowOverrideInputToolsItem.Webhook
  | PromptAgentApiModelWorkflowOverrideInputToolsItem.Client
  | PromptAgentApiModelWorkflowOverrideInputToolsItem.System
  | PromptAgentApiModelWorkflowOverrideInputToolsItem.ApiIntegrationWebhook
  | PromptAgentApiModelWorkflowOverrideInputToolsItem.Smb;

export namespace PromptAgentApiModelWorkflowOverrideInputToolsItem {
  export interface Webhook extends _WebhookToolConfigInput {
    type: 'webhook';
  }
  export interface Client extends _ClientToolConfigInput {
    type: 'client';
  }
  export interface System extends _SystemToolConfigInput {
    type: 'system';
  }
  export interface ApiIntegrationWebhook extends _ApiIntegrationWebhookToolConfigInput {
    type: 'api_integration_webhook';
  }
  export interface Smb {
    type: 'smb';
    value?: unknown;
  }
}

export const promptAgentApiModelWorkflowOverrideInputToolsItem: core.serialization.Schema<
  any,
  PromptAgentApiModelWorkflowOverrideInputToolsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () => webhookToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  client: core.serialization.lazyObject(
    () => clientToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  system: core.serialization.lazyObject(
    () => systemToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  api_integration_webhook: core.serialization.lazyObject(
    () =>
      apiIntegrationWebhookToolConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  smb: core.serialization.object({ value: core.serialization.unknown() }),
});
export const promptAgentApiModelWorkflowOverrideInputToolsItemResponse =
  promptAgentApiModelWorkflowOverrideInputToolsItem;
export const promptAgentApiModelWorkflowOverrideInputToolsItemRequest =
  promptAgentApiModelWorkflowOverrideInputToolsItem;
