import * as core from '../../core';
import { MergeProposalReview, mergeProposalReview } from './MergeProposalReview';
import { MergeProposalComment, mergeProposalComment } from './MergeProposalComment';
import {
  AgentMergeProposalResponseOutcome,
  agentMergeProposalResponseOutcome,
} from './AgentMergeProposalResponseOutcome';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface AgentMergeProposalResponse {
  id: string;
  agentId: string;
  sourceBranchId: string;
  targetBranchId: string;
  sourceTipVersionIdAtCreation: string;
  title: string;
  description?: string;
  requestedReviewerUserIds?: string[];
  reviews?: MergeProposalReview[];
  comments?: MergeProposalComment[];
  outcome?: AgentMergeProposalResponseOutcome;
  createdAt: number;
  updatedAt: number;
  /** User ID of the merge_proposal's author. */
  authorUserId?: string;
  /** Access information for the merge_proposal, including creator. */
  accessInfo?: ResourceAccessInfo;
}
/**
 * zurg schema for the AgentMergeProposalResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentMergeProposalResponse: core.serialization.Schema<
  any,
  AgentMergeProposalResponse
> = core.serialization.object({
  id: core.serialization.string(),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  sourceBranchId: core.serialization.property('source_branch_id', core.serialization.string()),
  targetBranchId: core.serialization.property('target_branch_id', core.serialization.string()),
  sourceTipVersionIdAtCreation: core.serialization.property(
    'source_tip_version_id_at_creation',
    core.serialization.string(),
  ),
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
  requestedReviewerUserIds: core.serialization.property(
    'requested_reviewer_user_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  reviews: core.serialization.list(core.serialization.lazy(() => mergeProposalReview)).optional(),
  comments: core.serialization.list(core.serialization.lazy(() => mergeProposalComment)).optional(),
  outcome: core.serialization.lazy(() => agentMergeProposalResponseOutcome).optional(),
  createdAt: core.serialization.property('created_at', core.serialization.number()),
  updatedAt: core.serialization.property('updated_at', core.serialization.number()),
  authorUserId: core.serialization.property(
    'author_user_id',
    core.serialization.string().optional(),
  ),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo).optional(),
  ),
});
export const agentMergeProposalResponseResponse = agentMergeProposalResponse;
export const agentMergeProposalResponseRequest = agentMergeProposalResponse;
