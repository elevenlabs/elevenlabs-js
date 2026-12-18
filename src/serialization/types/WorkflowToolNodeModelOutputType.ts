import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowToolNodeModelOutputType } from '../../api/types/WorkflowToolNodeModelOutputType';

export const WorkflowToolNodeModelOutputType: core.serialization.Schema<
  WorkflowToolNodeModelOutputType.Raw,
  ElevenLabs.WorkflowToolNodeModelOutputType
> = workflowToolNodeModelOutputType;

export declare namespace WorkflowToolNodeModelOutputType {
  export type Raw = 'tool';
}
