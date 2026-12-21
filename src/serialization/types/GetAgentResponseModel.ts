import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentResponseModelRequest,
  getAgentResponseModelResponse,
} from '../../api/types/GetAgentResponseModel';
import type { AgentMetadataResponseModel } from './AgentMetadataResponseModel';
import type { AgentPlatformSettingsResponseModel } from './AgentPlatformSettingsResponseModel';
import type { AgentWorkflowResponseModel } from './AgentWorkflowResponseModel';
import type { ConversationalConfig } from './ConversationalConfig';
import type { GetAgentResponseModelPhoneNumbersItem } from './GetAgentResponseModelPhoneNumbersItem';
import type { GetWhatsAppAccountResponse } from './GetWhatsAppAccountResponse';
import type { ProcedureRefResponseModel } from './ProcedureRefResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetAgentResponseModel: core.serialization.Schema<
  GetAgentResponseModel.Raw,
  ElevenLabs.GetAgentResponseModel
> = getAgentResponseModelResponse;

export declare namespace GetAgentResponseModel {
  export interface Raw {
    agent_id: string;
    name: string;
    conversation_config: ConversationalConfig.Raw;
    metadata: AgentMetadataResponseModel.Raw;
    platform_settings?: AgentPlatformSettingsResponseModel.Raw | null;
    phone_numbers?: GetAgentResponseModelPhoneNumbersItem.Raw[] | null;
    whatsapp_accounts?: GetWhatsAppAccountResponse.Raw[] | null;
    workflow?: AgentWorkflowResponseModel.Raw | null;
    access_info?: ResourceAccessInfo.Raw | null;
    tags?: string[] | null;
    version_id?: string | null;
    branch_id?: string | null;
    main_branch_id?: string | null;
    procedures?: Record<string, ProcedureRefResponseModel.Raw> | null;
    default_hold_audio_url?: string | null;
  }
}
