import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataInternalRequest,
  conversationInitiationClientDataInternalResponse,
} from '../../api/types/ConversationInitiationClientDataInternal';
import type { ConversationConfigClientOverrideOutput } from './ConversationConfigClientOverrideOutput';
import type { ConversationInitiationSourceInfo } from './ConversationInitiationSourceInfo';
import type { OrchestratorToolMockBehaviorConfig } from './OrchestratorToolMockBehaviorConfig';
import type { ToolResponseMockConfigOutput } from './ToolResponseMockConfigOutput';

export const ConversationInitiationClientDataInternal: core.serialization.Schema<
  ConversationInitiationClientDataInternal.Raw,
  ElevenLabs.ConversationInitiationClientDataInternal
> = conversationInitiationClientDataInternalResponse;

export declare namespace ConversationInitiationClientDataInternal {
  export interface Raw {
    conversation_config_override?: ConversationConfigClientOverrideOutput.Raw | null;
    custom_llm_extra_body?: Record<string, unknown> | null;
    user_id?: string | null;
    source_info?: ConversationInitiationSourceInfo.Raw | null;
    branch_id?: string | null;
    environment?: string | null;
    starting_workflow_node_id?: string | null;
    procedure_ids?: string[] | null;
    start_procedure_ids?: string[] | null;
    dynamic_variables?: Record<string, unknown> | null;
    tool_mock_config?: OrchestratorToolMockBehaviorConfig.Raw | null;
    tool_mock_overrides?: Record<string, ToolResponseMockConfigOutput.Raw[]> | null;
  }
}
