import * as core from '../../core';

export interface CreateAgentMergeProposalResponseModel {
  /** ID of the created merge_proposal */
  createdMergeProposalId: string;
}
/**
 * zurg schema for the CreateAgentMergeProposalResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentMergeProposalResponseModel: core.serialization.Schema<
  any,
  CreateAgentMergeProposalResponseModel
> = core.serialization.object({
  createdMergeProposalId: core.serialization.property(
    'created_merge_proposal_id',
    core.serialization.string(),
  ),
});
export const createAgentMergeProposalResponseModelResponse = createAgentMergeProposalResponseModel;
export const createAgentMergeProposalResponseModelRequest = createAgentMergeProposalResponseModel;
