import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputRequest,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputResponse,
} from '../../api/types/ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType';
import type { DynamicVariableUpdateCommonModel } from './DynamicVariableUpdateCommonModel';

export const ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput: core.serialization.Schema<
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput.Raw,
  ElevenLabs.ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput
> = conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputResponse;

export declare namespace ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput {
  export interface Raw {
    request_id: string;
    tool_name: string;
    tool_id?: string | null;
    result_value: string;
    is_error: boolean;
    is_blocked?: boolean | null;
    tool_has_been_called: boolean;
    tool_latency_secs?: number | null;
    error_type?: string | null;
    raw_error_message?: string | null;
    dynamic_variable_updates?: DynamicVariableUpdateCommonModel.Raw[] | null;
    type: ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInputType.Raw;
    integration_id?: string | null;
    credential_id?: string | null;
    integration_connection_id?: string | null;
  }
}
