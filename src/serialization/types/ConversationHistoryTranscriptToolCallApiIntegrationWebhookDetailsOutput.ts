import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputRequest,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput';
import type { ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType } from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType';
import type { ConversationHistoryTranscriptToolCallIntegrationFunctionDetails } from './ConversationHistoryTranscriptToolCallIntegrationFunctionDetails';
import type { ConversationHistoryTranscriptToolCallWebhookDetails } from './ConversationHistoryTranscriptToolCallWebhookDetails';

export const ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput
> =
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputResponse as unknown as core.serialization.Schema<
    ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput.Raw,
    ElevenLabs.ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput
  >;

export declare namespace ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput {
  export interface Raw {
    type: ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputType.Raw;
    integration_id: string;
    credential_id: string;
    integration_connection_id: string;
    webhook_details: ConversationHistoryTranscriptToolCallWebhookDetails.Raw;
    function_details: ConversationHistoryTranscriptToolCallIntegrationFunctionDetails.Raw | null;
  }
}
