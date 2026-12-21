import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStartNodeModelInputRequest,
  workflowStartNodeModelInputResponse,
} from '../../api/types/WorkflowStartNodeModelInput';
import type { PositionInput } from './PositionInput';

export const WorkflowStartNodeModelInput: core.serialization.Schema<
  WorkflowStartNodeModelInput.Raw,
  ElevenLabs.WorkflowStartNodeModelInput
> = workflowStartNodeModelInputResponse;

export declare namespace WorkflowStartNodeModelInput {
  export interface Raw {
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
  }
}
