import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelWorkflowOverrideOutputToolsItemRequest,
  promptAgentApiModelWorkflowOverrideOutputToolsItemResponse,
} from '../../api/types/PromptAgentApiModelWorkflowOverrideOutputToolsItem';
import type { ApiIntegrationWebhookToolConfigOutput as _ApiIntegrationWebhookToolConfigOutput } from './ApiIntegrationWebhookToolConfigOutput';
import type { ClientToolConfigOutput as _ClientToolConfigOutput } from './ClientToolConfigOutput';
import type { McpToolConfigOutput as _McpToolConfigOutput } from './McpToolConfigOutput';
import type { SystemToolConfigOutput as _SystemToolConfigOutput } from './SystemToolConfigOutput';
import type { WebhookToolConfigOutput as _WebhookToolConfigOutput } from './WebhookToolConfigOutput';

export const PromptAgentApiModelWorkflowOverrideOutputToolsItem: core.serialization.Schema<
  PromptAgentApiModelWorkflowOverrideOutputToolsItem.Raw,
  ElevenLabs.PromptAgentApiModelWorkflowOverrideOutputToolsItem
> = promptAgentApiModelWorkflowOverrideOutputToolsItemResponse;

export declare namespace PromptAgentApiModelWorkflowOverrideOutputToolsItem {
  export type Raw =
    | PromptAgentApiModelWorkflowOverrideOutputToolsItem.Webhook
    | PromptAgentApiModelWorkflowOverrideOutputToolsItem.Client
    | PromptAgentApiModelWorkflowOverrideOutputToolsItem.System
    | PromptAgentApiModelWorkflowOverrideOutputToolsItem.Mcp
    | PromptAgentApiModelWorkflowOverrideOutputToolsItem.ApiIntegrationWebhook
    | PromptAgentApiModelWorkflowOverrideOutputToolsItem.Smb;

  export type Webhook = Omit<_WebhookToolConfigOutput.Raw, 'type'> & {
    type: 'webhook';
  };
  export type Client = Omit<_ClientToolConfigOutput.Raw, 'type'> & {
    type: 'client';
  };
  export interface System extends _SystemToolConfigOutput.Raw {
    type: 'system';
  }
  export type Mcp = Omit<_McpToolConfigOutput.Raw, 'type'> & {
    type: 'mcp';
  };
  export interface ApiIntegrationWebhook extends _ApiIntegrationWebhookToolConfigOutput.Raw {
    type: 'api_integration_webhook';
  }
  export interface Smb {
    type: 'smb';
    value?: unknown;
  }
}
