import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  patchConvAiSettingsRequestRequest,
  patchConvAiSettingsRequestResponse,
} from '../../../../../../api/resources/agents/resources/settings/types/PatchConvAiSettingsRequest';
import type { ConvAiWebhooks } from '../../../../../types/ConvAiWebhooks';
import type { ConversationInitiationClientDataWebhook } from '../../../../../types/ConversationInitiationClientDataWebhook';
import type { LivekitStackType } from '../../../../../types/LivekitStackType';
import type { WorkspaceUserMemorySettings } from '../../../../../types/WorkspaceUserMemorySettings';

export const PatchConvAiSettingsRequest: core.serialization.Schema<
  PatchConvAiSettingsRequest.Raw,
  ElevenLabs.agents.settings.PatchConvAiSettingsRequest
> = patchConvAiSettingsRequestResponse;

export declare namespace PatchConvAiSettingsRequest {
  export interface Raw {
    conversation_initiation_client_data_webhook?: ConversationInitiationClientDataWebhook.Raw | null;
    webhooks?: ConvAiWebhooks.Raw | null;
    can_use_mcp_servers?: boolean | null;
    rag_retention_period_days?: number | null;
    conversation_embedding_retention_days?: number | null;
    default_livekit_stack?: LivekitStackType.Raw | null;
    user_memory?: WorkspaceUserMemorySettings.Raw | null;
  }
}
