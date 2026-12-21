import * as core from '../../core';
import {
  UnitTestWorkflowNodeTransitionEvaluationNodeIdType,
  unitTestWorkflowNodeTransitionEvaluationNodeIdType,
} from './UnitTestWorkflowNodeTransitionEvaluationNodeIdType';

export interface UnitTestWorkflowNodeTransitionEvaluationNodeId {
  type?: UnitTestWorkflowNodeTransitionEvaluationNodeIdType;
  /** The ID of the agent whose workflow contains the target node. */
  agentId: string;
  /** The ID of the workflow node that the agent should transition to. */
  targetNodeId: string;
}
/**
 * zurg schema for the UnitTestWorkflowNodeTransitionEvaluationNodeId model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const unitTestWorkflowNodeTransitionEvaluationNodeId: core.serialization.Schema<
  any,
  UnitTestWorkflowNodeTransitionEvaluationNodeId
> = core.serialization.object({
  type: core.serialization
    .lazy(() => unitTestWorkflowNodeTransitionEvaluationNodeIdType)
    .optional(),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  targetNodeId: core.serialization.property('target_node_id', core.serialization.string()),
});
export const unitTestWorkflowNodeTransitionEvaluationNodeIdResponse =
  unitTestWorkflowNodeTransitionEvaluationNodeId;
export const unitTestWorkflowNodeTransitionEvaluationNodeIdRequest =
  unitTestWorkflowNodeTransitionEvaluationNodeId;
