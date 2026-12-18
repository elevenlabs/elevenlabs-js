import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mergePreviewResponseModelRequest,
  mergePreviewResponseModelResponse,
} from '../../api/types/MergePreviewResponseModel';
import type { AgentMetadataResponseModel } from './AgentMetadataResponseModel';
import type { AgentPlatformSettingsResponseModel } from './AgentPlatformSettingsResponseModel';
import type { AgentWorkflowResponseModel } from './AgentWorkflowResponseModel';
import type { ConversationalConfig } from './ConversationalConfig';
import type { FieldConflict } from './FieldConflict';
import type { GetWhatsAppAccountResponse } from './GetWhatsAppAccountResponse';
import type { MergePreviewResponseModelPhoneNumbersItem } from './MergePreviewResponseModelPhoneNumbersItem';
import type { ProcedureRefResponseModel } from './ProcedureRefResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const MergePreviewResponseModel: core.serialization.Schema<
  MergePreviewResponseModel.Raw,
  ElevenLabs.MergePreviewResponseModel
> = mergePreviewResponseModelResponse;

export declare namespace MergePreviewResponseModel {
  export interface Raw {
    agent_id: string;
    name: string;
    conversation_config: ConversationalConfig.Raw;
    metadata: AgentMetadataResponseModel.Raw;
    platform_settings?: AgentPlatformSettingsResponseModel.Raw | null;
    phone_numbers?: MergePreviewResponseModelPhoneNumbersItem.Raw[] | null;
    whatsapp_accounts?: GetWhatsAppAccountResponse.Raw[] | null;
    workflow?: AgentWorkflowResponseModel.Raw | null;
    access_info?: ResourceAccessInfo.Raw | null;
    tags?: string[] | null;
    version_id?: string | null;
    branch_id?: string | null;
    main_branch_id?: string | null;
    procedures?: Record<string, ProcedureRefResponseModel.Raw> | null;
    default_hold_audio_url?: string | null;
    overridden_fields?: string[] | null;
    conflicts?: FieldConflict.Raw[] | null;
    source_identical_to_target?: boolean | null;
    source_tip_version_id?: string | null;
    target_tip_version_id?: string | null;
    merge_error?: string | null;
  }
}
