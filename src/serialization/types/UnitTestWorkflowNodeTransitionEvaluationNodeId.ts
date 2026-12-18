import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestWorkflowNodeTransitionEvaluationNodeIdRequest,
  unitTestWorkflowNodeTransitionEvaluationNodeIdResponse,
} from '../../api/types/UnitTestWorkflowNodeTransitionEvaluationNodeId';
import type { UnitTestWorkflowNodeTransitionEvaluationNodeIdType } from './UnitTestWorkflowNodeTransitionEvaluationNodeIdType';

export const UnitTestWorkflowNodeTransitionEvaluationNodeId: core.serialization.Schema<
  UnitTestWorkflowNodeTransitionEvaluationNodeId.Raw,
  ElevenLabs.UnitTestWorkflowNodeTransitionEvaluationNodeId
> = unitTestWorkflowNodeTransitionEvaluationNodeIdResponse;

export declare namespace UnitTestWorkflowNodeTransitionEvaluationNodeId {
  export interface Raw {
    type?: UnitTestWorkflowNodeTransitionEvaluationNodeIdType.Raw | null;
    agent_id: string;
    target_node_id: string;
  }
}
