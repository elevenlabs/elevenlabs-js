import * as core from '../../core';

export interface CreateAgentBranchResponseModel {
  /** ID of the created branch */
  createdBranchId: string;
  /** ID of the first version on the created branch */
  createdVersionId: string;
}
/**
 * zurg schema for the CreateAgentBranchResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentBranchResponseModel: core.serialization.Schema<
  any,
  CreateAgentBranchResponseModel
> = core.serialization.object({
  createdBranchId: core.serialization.property('created_branch_id', core.serialization.string()),
  createdVersionId: core.serialization.property('created_version_id', core.serialization.string()),
});
export const createAgentBranchResponseModelResponse = createAgentBranchResponseModel;
export const createAgentBranchResponseModelRequest = createAgentBranchResponseModel;
