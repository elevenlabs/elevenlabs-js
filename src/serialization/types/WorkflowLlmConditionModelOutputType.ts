import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowLlmConditionModelOutputType } from '../../api/types/WorkflowLlmConditionModelOutputType';

export const WorkflowLlmConditionModelOutputType: core.serialization.Schema<
  WorkflowLlmConditionModelOutputType.Raw,
  ElevenLabs.WorkflowLlmConditionModelOutputType
> = workflowLlmConditionModelOutputType;

export declare namespace WorkflowLlmConditionModelOutputType {
  export type Raw = 'llm';
}
