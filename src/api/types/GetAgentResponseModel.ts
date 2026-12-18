import * as core from '../../core';
import { ConversationalConfig, conversationalConfig } from './ConversationalConfig';
import {
  AgentMetadataResponseModel,
  agentMetadataResponseModel,
} from './AgentMetadataResponseModel';
import {
  AgentPlatformSettingsResponseModel,
  agentPlatformSettingsResponseModel,
} from './AgentPlatformSettingsResponseModel';
import {
  GetAgentResponseModelPhoneNumbersItem,
  getAgentResponseModelPhoneNumbersItem,
} from './GetAgentResponseModelPhoneNumbersItem';
import {
  GetWhatsAppAccountResponse,
  getWhatsAppAccountResponse,
} from './GetWhatsAppAccountResponse';
import {
  AgentWorkflowResponseModel,
  agentWorkflowResponseModel,
} from './AgentWorkflowResponseModel';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import { ProcedureRefResponseModel, procedureRefResponseModel } from './ProcedureRefResponseModel';

export interface GetAgentResponseModel {
  /** The ID of the agent */
  agentId: string;
  /** The name of the agent */
  name: string;
  conversationConfig: ConversationalConfig;
  metadata: AgentMetadataResponseModel;
  platformSettings?: AgentPlatformSettingsResponseModel;
  /** The phone numbers of the agent */
  phoneNumbers?: GetAgentResponseModelPhoneNumbersItem[];
  /** WhatsApp accounts assigned to the agent */
  whatsappAccounts?: GetWhatsAppAccountResponse[];
  workflow?: AgentWorkflowResponseModel;
  /** The access information of the agent for the user */
  accessInfo?: ResourceAccessInfo;
  /** Agent tags used to categorize the agent */
  tags?: string[];
  /** The ID of the version the agent is on */
  versionId?: string;
  /** The ID of the branch the agent is on */
  branchId?: string;
  /** The ID of the main branch for this agent */
  mainBranchId?: string;
  /** Procedures keyed by procedure_id. */
  procedures?: Record<string, ProcedureRefResponseModel>;
  /** URL of the default hold tone played to queued callers when no custom hold audio is uploaded, so the dashboard can preview it. */
  defaultHoldAudioUrl?: string;
}
/**
 * zurg schema for the GetAgentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentResponseModel: core.serialization.Schema<any, GetAgentResponseModel> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
    name: core.serialization.string(),
    conversationConfig: core.serialization.property(
      'conversation_config',
      core.serialization.lazy(() => conversationalConfig),
    ),
    metadata: core.serialization.lazy(() => agentMetadataResponseModel),
    platformSettings: core.serialization.property(
      'platform_settings',
      core.serialization.lazy(() => agentPlatformSettingsResponseModel).optional(),
    ),
    phoneNumbers: core.serialization.property(
      'phone_numbers',
      core.serialization
        .list(core.serialization.lazy(() => getAgentResponseModelPhoneNumbersItem))
        .optional(),
    ),
    whatsappAccounts: core.serialization.property(
      'whatsapp_accounts',
      core.serialization.list(core.serialization.lazy(() => getWhatsAppAccountResponse)).optional(),
    ),
    workflow: core.serialization.lazy(() => agentWorkflowResponseModel).optional(),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo).optional(),
    ),
    tags: core.serialization.list(core.serialization.string()).optional(),
    versionId: core.serialization.property('version_id', core.serialization.string().optional()),
    branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
    mainBranchId: core.serialization.property(
      'main_branch_id',
      core.serialization.string().optional(),
    ),
    procedures: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => procedureRefResponseModel),
      )
      .optional(),
    defaultHoldAudioUrl: core.serialization.property(
      'default_hold_audio_url',
      core.serialization.string().optional(),
    ),
  });
export const getAgentResponseModelResponse = getAgentResponseModel;
export const getAgentResponseModelRequest = getAgentResponseModel;
