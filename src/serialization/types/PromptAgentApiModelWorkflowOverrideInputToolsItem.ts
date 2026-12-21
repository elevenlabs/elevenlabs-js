import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelWorkflowOverrideInputToolsItemRequest,
  promptAgentApiModelWorkflowOverrideInputToolsItemResponse,
} from '../../api/types/PromptAgentApiModelWorkflowOverrideInputToolsItem';
import type { ApiIntegrationWebhookToolConfigInput as _ApiIntegrationWebhookToolConfigInput } from './ApiIntegrationWebhookToolConfigInput';
import type { ClientToolConfigInput as _ClientToolConfigInput } from './ClientToolConfigInput';
import type { SystemToolConfigInput as _SystemToolConfigInput } from './SystemToolConfigInput';
import type { WebhookToolConfigInput as _WebhookToolConfigInput } from './WebhookToolConfigInput';

export const PromptAgentApiModelWorkflowOverrideInputToolsItem: core.serialization.Schema<
  PromptAgentApiModelWorkflowOverrideInputToolsItem.Raw,
  ElevenLabs.PromptAgentApiModelWorkflowOverrideInputToolsItem
> = promptAgentApiModelWorkflowOverrideInputToolsItemResponse;

export declare namespace PromptAgentApiModelWorkflowOverrideInputToolsItem {
  export type Raw =
    | PromptAgentApiModelWorkflowOverrideInputToolsItem.Webhook
    | PromptAgentApiModelWorkflowOverrideInputToolsItem.Client
    | PromptAgentApiModelWorkflowOverrideInputToolsItem.System
    | PromptAgentApiModelWorkflowOverrideInputToolsItem.ApiIntegrationWebhook
    | PromptAgentApiModelWorkflowOverrideInputToolsItem.Smb;

  export type Webhook = Omit<_WebhookToolConfigInput.Raw, 'type'> & {
    type: 'webhook';
  };
  export type Client = Omit<_ClientToolConfigInput.Raw, 'type'> & {
    type: 'client';
  };
  export interface System extends _SystemToolConfigInput.Raw {
    type: 'system';
  }
  export type ApiIntegrationWebhook = Omit<_ApiIntegrationWebhookToolConfigInput.Raw, 'type'> & {
    type: 'api_integration_webhook';
  };
  export interface Smb {
    type: 'smb';
    value?: unknown;
  }
}
