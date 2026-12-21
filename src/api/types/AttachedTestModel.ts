import * as core from '../../core';

export interface AttachedTestModel {
  testId: string;
  workflowNodeId?: string;
}
/**
 * zurg schema for the AttachedTestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attachedTestModel: core.serialization.Schema<any, AttachedTestModel> =
  core.serialization.object({
    testId: core.serialization.property('test_id', core.serialization.string()),
    workflowNodeId: core.serialization.property(
      'workflow_node_id',
      core.serialization.string().optional(),
    ),
  });
export const attachedTestModelResponse = attachedTestModel;
export const attachedTestModelRequest = attachedTestModel;
