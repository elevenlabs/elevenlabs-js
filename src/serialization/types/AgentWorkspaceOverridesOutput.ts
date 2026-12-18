import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentWorkspaceOverridesOutputRequest,
  agentWorkspaceOverridesOutputResponse,
} from '../../api/types/AgentWorkspaceOverridesOutput';
import type { ConvAiWebhooks } from './ConvAiWebhooks';
import type { ConversationInitiationClientDataWebhook } from './ConversationInitiationClientDataWebhook';

export const AgentWorkspaceOverridesOutput: core.serialization.Schema<
  AgentWorkspaceOverridesOutput.Raw,
  ElevenLabs.AgentWorkspaceOverridesOutput
> = agentWorkspaceOverridesOutputResponse;

export declare namespace AgentWorkspaceOverridesOutput {
  export interface Raw {
    conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook.Raw | null;
    webhooks?: ConvAiWebhooks.Raw | null;
  }
}
