import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { unitTestWorkflowNodeTransitionEvaluationNodeIdType } from '../../api/types/UnitTestWorkflowNodeTransitionEvaluationNodeIdType';

export const UnitTestWorkflowNodeTransitionEvaluationNodeIdType: core.serialization.Schema<
  UnitTestWorkflowNodeTransitionEvaluationNodeIdType.Raw,
  ElevenLabs.UnitTestWorkflowNodeTransitionEvaluationNodeIdType
> = unitTestWorkflowNodeTransitionEvaluationNodeIdType;

export declare namespace UnitTestWorkflowNodeTransitionEvaluationNodeIdType {
  export type Raw = 'node_id';
}
