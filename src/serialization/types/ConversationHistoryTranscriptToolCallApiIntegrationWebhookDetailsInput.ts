import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput';
import type { ConversationHistoryTranscriptToolCallIntegrationFunctionDetails } from './ConversationHistoryTranscriptToolCallIntegrationFunctionDetails';
import type { ConversationHistoryTranscriptToolCallWebhookDetails } from './ConversationHistoryTranscriptToolCallWebhookDetails';

export const ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput
> = conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse;

export declare namespace ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput {
  export interface Raw {
    integration_id?: string | null;
    credential_id?: string | null;
    integration_connection_id?: string | null;
    webhook_details: ConversationHistoryTranscriptToolCallWebhookDetails.Raw;
    function_details?: ConversationHistoryTranscriptToolCallIntegrationFunctionDetails.Raw | null;
  }
}
