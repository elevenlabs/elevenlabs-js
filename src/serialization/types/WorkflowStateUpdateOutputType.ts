import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowStateUpdateOutputType } from '../../api/types/WorkflowStateUpdateOutputType';

export const WorkflowStateUpdateOutputType: core.serialization.Schema<
  WorkflowStateUpdateOutputType.Raw,
  ElevenLabs.WorkflowStateUpdateOutputType
> = workflowStateUpdateOutputType;

export declare namespace WorkflowStateUpdateOutputType {
  export type Raw = 'dynamic_variable';
}
