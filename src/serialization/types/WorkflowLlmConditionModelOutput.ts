import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowLlmConditionModelOutputRequest,
  workflowLlmConditionModelOutputResponse,
} from '../../api/types/WorkflowLlmConditionModelOutput';
import type { WorkflowLlmConditionModelOutputType } from './WorkflowLlmConditionModelOutputType';

export const WorkflowLlmConditionModelOutput: core.serialization.Schema<
  WorkflowLlmConditionModelOutput.Raw,
  ElevenLabs.WorkflowLlmConditionModelOutput
> = workflowLlmConditionModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowLlmConditionModelOutput.Raw,
  ElevenLabs.WorkflowLlmConditionModelOutput
>;

export declare namespace WorkflowLlmConditionModelOutput {
  export interface Raw {
    label: string | null;
    type: WorkflowLlmConditionModelOutputType.Raw;
    condition: string;
  }
}
