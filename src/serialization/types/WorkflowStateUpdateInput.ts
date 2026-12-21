import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStateUpdateInputRequest,
  workflowStateUpdateInputResponse,
} from '../../api/types/WorkflowStateUpdateInput';
import type { AstNodeInput } from './AstNodeInput';
import type { WorkflowStateUpdateInputType } from './WorkflowStateUpdateInputType';

export const WorkflowStateUpdateInput: core.serialization.Schema<
  WorkflowStateUpdateInput.Raw,
  ElevenLabs.WorkflowStateUpdateInput
> = workflowStateUpdateInputResponse;

export declare namespace WorkflowStateUpdateInput {
  export interface Raw {
    type?: WorkflowStateUpdateInputType.Raw | null;
    variable_name: string;
    expression: AstNodeInput.Raw;
    required?: boolean | null;
  }
}
