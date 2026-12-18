import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest,
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse,
} from '../../../../../../api/resources/agents/resources/branches/types/BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost';
import type { AgentWorkflowRequestModel } from '../../../../../types/AgentWorkflowRequestModel';

export const BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost: core.serialization.Schema<
  BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost.Raw,
  ElevenLabs.agents.branches.BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost
> = bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse;

export declare namespace BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost {
  export interface Raw {
    parent_version_id: string;
    name: string;
    description: string;
    conversation_config?: Record<string, unknown> | null;
    platform_settings?: Record<string, unknown> | null;
    workflow?: AgentWorkflowRequestModel.Raw | null;
    include_draft?: boolean | null;
  }
}
