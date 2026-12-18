import * as core from '../../core';
import {
  ConversationHistoryTranscriptToolCallWebhookDetails,
  conversationHistoryTranscriptToolCallWebhookDetails,
} from './ConversationHistoryTranscriptToolCallWebhookDetails';
import {
  ConversationHistoryTranscriptToolCallIntegrationFunctionDetails,
  conversationHistoryTranscriptToolCallIntegrationFunctionDetails,
} from './ConversationHistoryTranscriptToolCallIntegrationFunctionDetails';

export interface ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput {
  integrationId?: string;
  credentialId?: string;
  integrationConnectionId?: string;
  webhookDetails: ConversationHistoryTranscriptToolCallWebhookDetails;
  functionDetails?: ConversationHistoryTranscriptToolCallIntegrationFunctionDetails;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput
> = core.serialization.object({
  integrationId: core.serialization.property(
    'integration_id',
    core.serialization.string().optional(),
  ),
  credentialId: core.serialization.property(
    'credential_id',
    core.serialization.string().optional(),
  ),
  integrationConnectionId: core.serialization.property(
    'integration_connection_id',
    core.serialization.string().optional(),
  ),
  webhookDetails: core.serialization.property(
    'webhook_details',
    core.serialization.lazy(() => conversationHistoryTranscriptToolCallWebhookDetails),
  ),
  functionDetails: core.serialization.property(
    'function_details',
    core.serialization
      .lazy(() => conversationHistoryTranscriptToolCallIntegrationFunctionDetails)
      .optional(),
  ),
});
export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse =
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput;
export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest =
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput;
