import * as core from '../../core';

export interface SingleTestRunRequestModel {
  /** ID of the test to run */
  testId: string;
  /** ID of the workflow node to run the test on. If not provided, the test will be run on the agent's default workflow node. */
  workflowNodeId?: string;
  /** ID of the root folder to run the test on. If not provided, the test will be run on the agent's default folder. */
  rootFolderId?: string;
  /** Name of the root folder to run the test on. If not provided, the test will be run on the agent's default folder. */
  rootFolderName?: string;
}
/**
 * zurg schema for the SingleTestRunRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const singleTestRunRequestModel: core.serialization.Schema<any, SingleTestRunRequestModel> =
  core.serialization.object({
    testId: core.serialization.property('test_id', core.serialization.string()),
    workflowNodeId: core.serialization.property(
      'workflow_node_id',
      core.serialization.string().optional(),
    ),
    rootFolderId: core.serialization.property(
      'root_folder_id',
      core.serialization.string().optional(),
    ),
    rootFolderName: core.serialization.property(
      'root_folder_name',
      core.serialization.string().optional(),
    ),
  });
export const singleTestRunRequestModelResponse = singleTestRunRequestModel;
export const singleTestRunRequestModelRequest = singleTestRunRequestModel;
