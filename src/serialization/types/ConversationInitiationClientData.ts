import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataRequest,
  conversationInitiationClientDataResponse,
} from '../../api/types/ConversationInitiationClientData';
import type { ConversationInitiationClientDataConversationConfigOverride } from './ConversationInitiationClientDataConversationConfigOverride';
import type { ConversationInitiationClientDataSourceInfo } from './ConversationInitiationClientDataSourceInfo';
import type { ConversationInitiationClientDataType } from './ConversationInitiationClientDataType';

export const ConversationInitiationClientData: core.serialization.Schema<
  ConversationInitiationClientData.Raw,
  ElevenLabs.ConversationInitiationClientData
> = conversationInitiationClientDataResponse;

export declare namespace ConversationInitiationClientData {
  export interface Raw {
    conversation_config_override?: ConversationInitiationClientDataConversationConfigOverride.Raw | null;
    custom_llm_extra_body?: Record<string, unknown> | null;
    user_id?: string | null;
    source_info?: ConversationInitiationClientDataSourceInfo.Raw | null;
    branch_id?: string | null;
    environment?: string | null;
    starting_workflow_node_id?: string | null;
    procedure_ids?: string[] | null;
    start_procedure_ids?: string[] | null;
    dynamic_variables?: Record<string, unknown> | null;
    type?: ConversationInitiationClientDataType.Raw | null;
  }
}
