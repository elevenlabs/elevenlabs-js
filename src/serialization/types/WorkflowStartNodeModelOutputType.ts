import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowStartNodeModelOutputType } from '../../api/types/WorkflowStartNodeModelOutputType';

export const WorkflowStartNodeModelOutputType: core.serialization.Schema<
  WorkflowStartNodeModelOutputType.Raw,
  ElevenLabs.WorkflowStartNodeModelOutputType
> = workflowStartNodeModelOutputType;

export declare namespace WorkflowStartNodeModelOutputType {
  export type Raw = 'start';
}
