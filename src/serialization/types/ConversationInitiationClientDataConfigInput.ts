import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConfigInputRequest,
  conversationInitiationClientDataConfigInputResponse,
} from '../../api/types/ConversationInitiationClientDataConfigInput';
import type { ConversationConfigClientOverrideConfigInput } from './ConversationConfigClientOverrideConfigInput';

export const ConversationInitiationClientDataConfigInput: core.serialization.Schema<
  ConversationInitiationClientDataConfigInput.Raw,
  ElevenLabs.ConversationInitiationClientDataConfigInput
> = conversationInitiationClientDataConfigInputResponse;

export declare namespace ConversationInitiationClientDataConfigInput {
  export interface Raw {
    conversation_config_override?: ConversationConfigClientOverrideConfigInput.Raw | null;
    custom_llm_extra_body?: boolean | null;
    enable_conversation_initiation_client_data_from_webhook?: boolean | null;
    enable_starting_workflow_node_id_from_client?: boolean | null;
    enable_procedure_ids_from_client?: boolean | null;
  }
}
