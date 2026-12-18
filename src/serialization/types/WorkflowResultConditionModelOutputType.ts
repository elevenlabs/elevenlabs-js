import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowResultConditionModelOutputType } from '../../api/types/WorkflowResultConditionModelOutputType';

export const WorkflowResultConditionModelOutputType: core.serialization.Schema<
  WorkflowResultConditionModelOutputType.Raw,
  ElevenLabs.WorkflowResultConditionModelOutputType
> = workflowResultConditionModelOutputType;

export declare namespace WorkflowResultConditionModelOutputType {
  export type Raw = 'result';
}
