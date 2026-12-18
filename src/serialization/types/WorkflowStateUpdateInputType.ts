import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowStateUpdateInputType } from '../../api/types/WorkflowStateUpdateInputType';

export const WorkflowStateUpdateInputType: core.serialization.Schema<
  WorkflowStateUpdateInputType.Raw,
  ElevenLabs.WorkflowStateUpdateInputType
> = workflowStateUpdateInputType;

export declare namespace WorkflowStateUpdateInputType {
  export type Raw = 'dynamic_variable';
}
