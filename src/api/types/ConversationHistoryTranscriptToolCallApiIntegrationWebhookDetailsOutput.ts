import * as core from '../../core';
import {
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType,
} from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType';
import {
  ConversationHistoryTranscriptToolCallWebhookDetails,
  conversationHistoryTranscriptToolCallWebhookDetails,
} from './ConversationHistoryTranscriptToolCallWebhookDetails';
import {
  ConversationHistoryTranscriptToolCallIntegrationFunctionDetails,
  conversationHistoryTranscriptToolCallIntegrationFunctionDetails,
} from './ConversationHistoryTranscriptToolCallIntegrationFunctionDetails';

export interface ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput {
  type: 'api_integration_webhook';
  integrationId: string;
  credentialId: string;
  integrationConnectionId: string;
  webhookDetails: ConversationHistoryTranscriptToolCallWebhookDetails;
  functionDetails?: ConversationHistoryTranscriptToolCallIntegrationFunctionDetails;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput
> = core.serialization.object({
  integrationId: core.serialization.property('integration_id', core.serialization.string()),
  credentialId: core.serialization.property('credential_id', core.serialization.string()),
  integrationConnectionId: core.serialization.property(
    'integration_connection_id',
    core.serialization.string(),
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
}) as unknown as core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput
>;
export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputResponse =
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput;
export const conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputRequest =
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput;
