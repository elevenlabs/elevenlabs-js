import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchRequest,
  updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse,
} from '../../../../../../api/resources/agents/resources/mergeProposals/types/BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch';

export const BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch: core.serialization.Schema<
  BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch.Raw,
  ElevenLabs.agents.mergeProposals.BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch
> = updateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatchResponse;

export declare namespace BodyUpdateAMergeProposalV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdPatch {
  export interface Raw {
    title?: string | null;
    description?: string | null;
    requested_reviewer_user_ids?: string[] | null;
    close?: boolean | null;
  }
}
