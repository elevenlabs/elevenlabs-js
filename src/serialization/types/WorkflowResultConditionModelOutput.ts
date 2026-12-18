import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowResultConditionModelOutputRequest,
  workflowResultConditionModelOutputResponse,
} from '../../api/types/WorkflowResultConditionModelOutput';
import type { WorkflowResultConditionModelOutputType } from './WorkflowResultConditionModelOutputType';

export const WorkflowResultConditionModelOutput: core.serialization.Schema<
  WorkflowResultConditionModelOutput.Raw,
  ElevenLabs.WorkflowResultConditionModelOutput
> = workflowResultConditionModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowResultConditionModelOutput.Raw,
  ElevenLabs.WorkflowResultConditionModelOutput
>;

export declare namespace WorkflowResultConditionModelOutput {
  export interface Raw {
    label: string | null;
    type: WorkflowResultConditionModelOutputType.Raw;
    successful: boolean;
  }
}
