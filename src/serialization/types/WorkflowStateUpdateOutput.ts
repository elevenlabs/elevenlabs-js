import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStateUpdateOutputRequest,
  workflowStateUpdateOutputResponse,
} from '../../api/types/WorkflowStateUpdateOutput';
import type { AstNodeOutput } from './AstNodeOutput';
import type { WorkflowStateUpdateOutputType } from './WorkflowStateUpdateOutputType';

export const WorkflowStateUpdateOutput: core.serialization.Schema<
  WorkflowStateUpdateOutput.Raw,
  ElevenLabs.WorkflowStateUpdateOutput
> = workflowStateUpdateOutputResponse;

export declare namespace WorkflowStateUpdateOutput {
  export interface Raw {
    type: WorkflowStateUpdateOutputType.Raw;
    variable_name: string;
    expression: AstNodeOutput.Raw;
    required: boolean;
  }
}
