import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConvAiSettingsResponseModelRequest,
  getConvAiSettingsResponseModelResponse,
} from '../../api/types/GetConvAiSettingsResponseModel';
import type { ConvAiWebhooks } from './ConvAiWebhooks';
import type { ConversationInitiationClientDataWebhook } from './ConversationInitiationClientDataWebhook';
import type { LivekitStackType } from './LivekitStackType';
import type { WorkspaceUserMemorySettings } from './WorkspaceUserMemorySettings';

export const GetConvAiSettingsResponseModel: core.serialization.Schema<
  GetConvAiSettingsResponseModel.Raw,
  ElevenLabs.GetConvAiSettingsResponseModel
> = getConvAiSettingsResponseModelResponse;

export declare namespace GetConvAiSettingsResponseModel {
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
