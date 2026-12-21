import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConfigOutputRequest,
  conversationInitiationClientDataConfigOutputResponse,
} from '../../api/types/ConversationInitiationClientDataConfigOutput';
import type { ConversationConfigClientOverrideConfigOutput } from './ConversationConfigClientOverrideConfigOutput';

export const ConversationInitiationClientDataConfigOutput: core.serialization.Schema<
  ConversationInitiationClientDataConfigOutput.Raw,
  ElevenLabs.ConversationInitiationClientDataConfigOutput
> = conversationInitiationClientDataConfigOutputResponse;

export declare namespace ConversationInitiationClientDataConfigOutput {
  export interface Raw {
    conversation_config_override?: ConversationConfigClientOverrideConfigOutput.Raw | null;
    custom_llm_extra_body?: boolean | null;
    enable_conversation_initiation_client_data_from_webhook?: boolean | null;
    enable_starting_workflow_node_id_from_client?: boolean | null;
    enable_procedure_ids_from_client?: boolean | null;
  }
}
