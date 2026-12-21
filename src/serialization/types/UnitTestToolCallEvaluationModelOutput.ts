import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestToolCallEvaluationModelOutputRequest,
  unitTestToolCallEvaluationModelOutputResponse,
} from '../../api/types/UnitTestToolCallEvaluationModelOutput';
import type { ReferencedToolCommonModel } from './ReferencedToolCommonModel';
import type { UnitTestGuardrailTriggerEvaluationModel } from './UnitTestGuardrailTriggerEvaluationModel';
import type { UnitTestToolCallParameter } from './UnitTestToolCallParameter';
import type { UnitTestWorkflowNodeTransitionEvaluationNodeId } from './UnitTestWorkflowNodeTransitionEvaluationNodeId';

export const UnitTestToolCallEvaluationModelOutput: core.serialization.Schema<
  UnitTestToolCallEvaluationModelOutput.Raw,
  ElevenLabs.UnitTestToolCallEvaluationModelOutput
> = unitTestToolCallEvaluationModelOutputResponse;

export declare namespace UnitTestToolCallEvaluationModelOutput {
  export interface Raw {
    parameters?: UnitTestToolCallParameter.Raw[] | null;
    referenced_tool?: ReferencedToolCommonModel.Raw | null;
    verify_absence?: boolean | null;
    workflow_node_transition?: UnitTestWorkflowNodeTransitionEvaluationNodeId.Raw | null;
    guardrail_trigger?: UnitTestGuardrailTriggerEvaluationModel.Raw | null;
  }
}
