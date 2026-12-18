import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataRequestInputRequest,
  conversationInitiationClientDataRequestInputResponse,
} from '../../api/types/ConversationInitiationClientDataRequestInput';
import type { ConversationConfigClientOverrideInput } from './ConversationConfigClientOverrideInput';
import type { ConversationInitiationSourceInfo } from './ConversationInitiationSourceInfo';

export const ConversationInitiationClientDataRequestInput: core.serialization.Schema<
  ConversationInitiationClientDataRequestInput.Raw,
  ElevenLabs.ConversationInitiationClientDataRequestInput
> = conversationInitiationClientDataRequestInputResponse;

export declare namespace ConversationInitiationClientDataRequestInput {
  export interface Raw {
    conversation_config_override?: ConversationConfigClientOverrideInput.Raw | null;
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
