import * as core from '../../../../../../core';
import {
  ConversationInitiationClientDataWebhook,
  conversationInitiationClientDataWebhook,
} from '../../../../../types/ConversationInitiationClientDataWebhook';
import { ConvAiWebhooks, convAiWebhooks } from '../../../../../types/ConvAiWebhooks';
import { LivekitStackType, livekitStackType } from '../../../../../types/LivekitStackType';
import {
  WorkspaceUserMemorySettings,
  workspaceUserMemorySettings,
} from '../../../../../types/WorkspaceUserMemorySettings';

export interface PatchConvAiSettingsRequest {
  conversationInitiationClientDataWebhook?: ConversationInitiationClientDataWebhook;
  webhooks?: ConvAiWebhooks;
  /** Whether the workspace can use MCP servers */
  canUseMcpServers?: boolean;
  ragRetentionPeriodDays?: number;
  /** Days to retain conversation embeddings. None means use the system default (30 days). */
  conversationEmbeddingRetentionDays?: number;
  defaultLivekitStack?: LivekitStackType;
  /** Workspace-wide user memory policy, applied to the memory of every agent in it. */
  userMemory?: WorkspaceUserMemorySettings;
}
/**
 * zurg schema for the PatchConvAiSettingsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const patchConvAiSettingsRequest: core.serialization.Schema<
  any,
  PatchConvAiSettingsRequest
> = core.serialization.object({
  conversationInitiationClientDataWebhook: core.serialization.property(
    'conversation_initiation_client_data_webhook',
    core.serialization.lazy(() => conversationInitiationClientDataWebhook).optional(),
  ),
  webhooks: core.serialization.lazy(() => convAiWebhooks).optional(),
  canUseMcpServers: core.serialization.property(
    'can_use_mcp_servers',
    core.serialization.boolean().optional(),
  ),
  ragRetentionPeriodDays: core.serialization.property(
    'rag_retention_period_days',
    core.serialization.number().optional(),
  ),
  conversationEmbeddingRetentionDays: core.serialization.property(
    'conversation_embedding_retention_days',
    core.serialization.number().optional(),
  ),
  defaultLivekitStack: core.serialization.property(
    'default_livekit_stack',
    core.serialization.lazy(() => livekitStackType).optional(),
  ),
  userMemory: core.serialization.property(
    'user_memory',
    core.serialization.lazy(() => workspaceUserMemorySettings).optional(),
  ),
});
export const patchConvAiSettingsRequestResponse = patchConvAiSettingsRequest;
export const patchConvAiSettingsRequestRequest = patchConvAiSettingsRequest;
