import * as core from '../../core';
import { UnitTestToolCallParameter, unitTestToolCallParameter } from './UnitTestToolCallParameter';
import { ReferencedToolCommonModel, referencedToolCommonModel } from './ReferencedToolCommonModel';
import {
  UnitTestWorkflowNodeTransitionEvaluationNodeId,
  unitTestWorkflowNodeTransitionEvaluationNodeId,
} from './UnitTestWorkflowNodeTransitionEvaluationNodeId';
import {
  UnitTestGuardrailTriggerEvaluationModel,
  unitTestGuardrailTriggerEvaluationModel,
} from './UnitTestGuardrailTriggerEvaluationModel';

export interface UnitTestToolCallEvaluationModelOutput {
  /** Parameters to evaluate for the agent's tool call. If empty, the tool call parameters are not evaluated. */
  parameters?: UnitTestToolCallParameter[];
  /** The tool to evaluate a call against. */
  referencedTool?: ReferencedToolCommonModel;
  /** Whether to verify that the tool was NOT called. */
  verifyAbsence?: boolean;
  /** Configuration for testing workflow node transitions. When set, the test will verify the agent transitions to the specified workflow node. */
  workflowNodeTransition?: UnitTestWorkflowNodeTransitionEvaluationNodeId;
  /** Evaluate guardrails triggered by the generated agent turn. */
  guardrailTrigger?: UnitTestGuardrailTriggerEvaluationModel;
}
/**
 * zurg schema for the UnitTestToolCallEvaluationModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const unitTestToolCallEvaluationModelOutput: core.serialization.Schema<
  any,
  UnitTestToolCallEvaluationModelOutput
> = core.serialization.object({
  parameters: core.serialization
    .list(core.serialization.lazy(() => unitTestToolCallParameter))
    .optional(),
  referencedTool: core.serialization.property(
    'referenced_tool',
    core.serialization.lazy(() => referencedToolCommonModel).optional(),
  ),
  verifyAbsence: core.serialization.property(
    'verify_absence',
    core.serialization.boolean().optional(),
  ),
  workflowNodeTransition: core.serialization.property(
    'workflow_node_transition',
    core.serialization.lazy(() => unitTestWorkflowNodeTransitionEvaluationNodeId).optional(),
  ),
  guardrailTrigger: core.serialization.property(
    'guardrail_trigger',
    core.serialization.lazy(() => unitTestGuardrailTriggerEvaluationModel).optional(),
  ),
});
export const unitTestToolCallEvaluationModelOutputResponse = unitTestToolCallEvaluationModelOutput;
export const unitTestToolCallEvaluationModelOutputRequest = unitTestToolCallEvaluationModelOutput;
