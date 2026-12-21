import * as core from '../../core';

export const UnitTestWorkflowNodeTransitionEvaluationNodeIdType = {
  NodeId: 'node_id',
} as const;

export type UnitTestWorkflowNodeTransitionEvaluationNodeIdType =
  (typeof UnitTestWorkflowNodeTransitionEvaluationNodeIdType)[keyof typeof UnitTestWorkflowNodeTransitionEvaluationNodeIdType];

export const unitTestWorkflowNodeTransitionEvaluationNodeIdType: core.serialization.Schema<
  any,
  UnitTestWorkflowNodeTransitionEvaluationNodeIdType
> = core.serialization.stringLiteral('node_id');
