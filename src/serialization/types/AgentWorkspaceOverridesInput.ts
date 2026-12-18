import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentWorkspaceOverridesInputRequest,
  agentWorkspaceOverridesInputResponse,
} from '../../api/types/AgentWorkspaceOverridesInput';
import type { ConvAiWebhooks } from './ConvAiWebhooks';
import type { ConversationInitiationClientDataWebhook } from './ConversationInitiationClientDataWebhook';

export const AgentWorkspaceOverridesInput: core.serialization.Schema<
  AgentWorkspaceOverridesInput.Raw,
  ElevenLabs.AgentWorkspaceOverridesInput
> = agentWorkspaceOverridesInputResponse;

export declare namespace AgentWorkspaceOverridesInput {
  export interface Raw {
    conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook.Raw | null;
    webhooks?: ConvAiWebhooks.Raw | null;
  }
}
