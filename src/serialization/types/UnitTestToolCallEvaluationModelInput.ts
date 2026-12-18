import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestToolCallEvaluationModelInputRequest,
  unitTestToolCallEvaluationModelInputResponse,
} from '../../api/types/UnitTestToolCallEvaluationModelInput';
import type { ReferencedToolCommonModel } from './ReferencedToolCommonModel';
import type { UnitTestGuardrailTriggerEvaluationModel } from './UnitTestGuardrailTriggerEvaluationModel';
import type { UnitTestToolCallParameter } from './UnitTestToolCallParameter';
import type { UnitTestWorkflowNodeTransitionEvaluationNodeId } from './UnitTestWorkflowNodeTransitionEvaluationNodeId';

export const UnitTestToolCallEvaluationModelInput: core.serialization.Schema<
  UnitTestToolCallEvaluationModelInput.Raw,
  ElevenLabs.UnitTestToolCallEvaluationModelInput
> = unitTestToolCallEvaluationModelInputResponse;

export declare namespace UnitTestToolCallEvaluationModelInput {
  export interface Raw {
    parameters?: UnitTestToolCallParameter.Raw[] | null;
    referenced_tool?: ReferencedToolCommonModel.Raw | null;
    verify_absence?: boolean | null;
    workflow_node_transition?: UnitTestWorkflowNodeTransitionEvaluationNodeId.Raw | null;
    guardrail_trigger?: UnitTestGuardrailTriggerEvaluationModel.Raw | null;
  }
}
