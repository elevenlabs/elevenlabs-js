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
  MergePreviewResponseModelPhoneNumbersItem,
  mergePreviewResponseModelPhoneNumbersItem,
} from './MergePreviewResponseModelPhoneNumbersItem';
import {
  GetWhatsAppAccountResponse,
  getWhatsAppAccountResponse,
} from './GetWhatsAppAccountResponse';
import {
  AgentWorkflowResponseModel,
  agentWorkflowResponseModel,
} from './AgentWorkflowResponseModel';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import { FieldConflict, fieldConflict } from './FieldConflict';
import { ProcedureRefResponseModel, procedureRefResponseModel } from './ProcedureRefResponseModel';

export interface MergePreviewResponseModel {
  /** The ID of the agent */
  agentId: string;
  /** The name of the agent */
  name: string;
  conversationConfig: ConversationalConfig;
  metadata: AgentMetadataResponseModel;
  platformSettings?: AgentPlatformSettingsResponseModel;
  /** The phone numbers of the agent */
  phoneNumbers?: MergePreviewResponseModelPhoneNumbersItem[];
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
  /** Dot-paths of config fields where both branches modified the same field relative to their common ancestor (conflicts). Present regardless of which side wins the conflict. */
  overriddenFields?: string[];
  /** Structured view of the same conflicts as overridden_fields, each carrying the value on the base (common ancestor), source branch, and target branch so the divergence can be presented and resolved field-by-field. A merge or rebase is rejected while any of them has no resolution in `conflict_resolutions`, unless the merge is forced. */
  conflicts?: FieldConflict[];
  /** True when the merge/rebase would be a no-op, i.e. the merged result is identical to the source branch tip. The rebase endpoint rejects in this case. */
  sourceIdenticalToTarget?: boolean;
  /** Tip version of the source branch (the rebased branch for a rebase) the preview was computed from. */
  sourceTipVersionId?: string;
  /** Tip version of the target branch (main for a rebase) the preview was computed from. */
  targetTipVersionId?: string;
  /** Why the merge doesn't combine into a valid configuration while conflicts are left to resolve. The preview then shows the branch the merge writes unchanged. */
  mergeError?: string;
}
/**
 * zurg schema for the MergePreviewResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mergePreviewResponseModel: core.serialization.Schema<any, MergePreviewResponseModel> =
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
        .list(core.serialization.lazy(() => mergePreviewResponseModelPhoneNumbersItem))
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
    overriddenFields: core.serialization.property(
      'overridden_fields',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    conflicts: core.serialization.list(core.serialization.lazy(() => fieldConflict)).optional(),
    sourceIdenticalToTarget: core.serialization.property(
      'source_identical_to_target',
      core.serialization.boolean().optional(),
    ),
    sourceTipVersionId: core.serialization.property(
      'source_tip_version_id',
      core.serialization.string().optional(),
    ),
    targetTipVersionId: core.serialization.property(
      'target_tip_version_id',
      core.serialization.string().optional(),
    ),
    mergeError: core.serialization.property('merge_error', core.serialization.string().optional()),
  });
export const mergePreviewResponseModelResponse = mergePreviewResponseModel;
export const mergePreviewResponseModelRequest = mergePreviewResponseModel;
