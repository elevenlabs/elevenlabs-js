import * as core from '../../core';
import {
  ConversationInitiationClientDataWebhook,
  conversationInitiationClientDataWebhook,
} from './ConversationInitiationClientDataWebhook';
import { ConvAiWebhooks, convAiWebhooks } from './ConvAiWebhooks';

export interface AgentWorkspaceOverridesOutput {
  /** The webhook to send conversation initiation client data to */
  conversationInitiationClientDataWebhook?: ConversationInitiationClientDataWebhook;
  webhooks?: ConvAiWebhooks;
}
/**
 * zurg schema for the AgentWorkspaceOverridesOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentWorkspaceOverridesOutput: core.serialization.Schema<
  any,
  AgentWorkspaceOverridesOutput
> = core.serialization.object({
  conversationInitiationClientDataWebhook: core.serialization.property(
    'conversation_initiation_client_data_webhook',
    core.serialization.lazy(() => conversationInitiationClientDataWebhook).optional(),
  ),
  webhooks: core.serialization.lazy(() => convAiWebhooks).optional(),
});
export const agentWorkspaceOverridesOutputResponse = agentWorkspaceOverridesOutput;
export const agentWorkspaceOverridesOutputRequest = agentWorkspaceOverridesOutput;
