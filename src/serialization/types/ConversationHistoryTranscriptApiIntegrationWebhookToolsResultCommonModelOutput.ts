import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputRequest,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputResponse,
} from '../../api/types/ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';

export const ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput: core.serialization.Schema<
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput.Raw,
  ElevenLabs.ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
> = conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputResponse;

export declare namespace ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput {
  export interface Raw {
    request_id: string;
    tool_name: string;
    tool_id: string | null;
    result_value: string;
    is_error: boolean;
    is_blocked: boolean;
    tool_has_been_called: boolean;
    tool_latency_secs: number;
    error_type: string;
    raw_error_message: string;
    dynamic_variable_updates: DynamicVariableUpdateCommonModel.Raw[];
    type: ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputType.Raw;
    integration_id: string;
    credential_id: string;
    integration_connection_id: string;
  }
}
