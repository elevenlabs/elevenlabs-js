import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchRequest,
  bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse,
} from '../../../../../../api/resources/agents/resources/branches/types/BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch';
import type { BranchProtectionStatus } from '../../../../../types/BranchProtectionStatus';

export const BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch: core.serialization.Schema<
  BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch.Raw,
  ElevenLabs.agents.branches.BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch
> = bodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatchResponse;

export declare namespace BodyUpdateAgentBranchV1ConvaiAgentsAgentIdBranchesBranchIdPatch {
  export interface Raw {
    name?: string | null;
    description?: string | null;
    is_archived?: boolean | null;
    protection_status?: BranchProtectionStatus.Raw | null;
    auto_rebase?: boolean | null;
    sync_branch_id?: string | null;
  }
}
