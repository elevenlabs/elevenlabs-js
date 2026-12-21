import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType } from '../../api/types/ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType';

export const ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType
> = conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType;

export declare namespace ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType {
  export type Raw = 'api_integration_webhook';
}
