import * as core from '../../../../../../core';
import {
  AgentWorkflowRequestModel,
  agentWorkflowRequestModel,
} from '../../../../../types/AgentWorkflowRequestModel';

export interface BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost {
  /** ID of the version to branch from */
  parentVersionId: string;
  /** Name of the branch. It is unique within the agent. */
  name: string;
  /** Description for the branch */
  description: string;
  /** Changes to apply to conversation config */
  conversationConfig?: Record<string, unknown>;
  /** Changes to apply to platform settings */
  platformSettings?: Record<string, unknown>;
  /** Updated workflow definition */
  workflow?: AgentWorkflowRequestModel;
  /** When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip. */
  includeDraft?: boolean;
}
/**
 * zurg schema for the BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost: core.serialization.Schema<
  any,
  BodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost
> = core.serialization.object({
  parentVersionId: core.serialization.property('parent_version_id', core.serialization.string()),
  name: core.serialization.string(),
  description: core.serialization.string(),
  conversationConfig: core.serialization.property(
    'conversation_config',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  platformSettings: core.serialization.property(
    'platform_settings',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  workflow: core.serialization.lazy(() => agentWorkflowRequestModel).optional(),
  includeDraft: core.serialization.property(
    'include_draft',
    core.serialization.boolean().optional(),
  ),
});
export const bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostResponse =
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost;
export const bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPostRequest =
  bodyCreateANewBranchV1ConvaiAgentsAgentIdBranchesPost;
