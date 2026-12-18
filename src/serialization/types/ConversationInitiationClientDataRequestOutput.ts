import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataRequestOutputRequest,
  conversationInitiationClientDataRequestOutputResponse,
} from '../../api/types/ConversationInitiationClientDataRequestOutput';
import type { ConversationConfigClientOverrideOutput } from './ConversationConfigClientOverrideOutput';
import type { ConversationInitiationSourceInfo } from './ConversationInitiationSourceInfo';

export const ConversationInitiationClientDataRequestOutput: core.serialization.Schema<
  ConversationInitiationClientDataRequestOutput.Raw,
  ElevenLabs.ConversationInitiationClientDataRequestOutput
> = conversationInitiationClientDataRequestOutputResponse;

export declare namespace ConversationInitiationClientDataRequestOutput {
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
  }
}
