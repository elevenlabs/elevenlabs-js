import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowUpdateStateNodeModelOutputType } from '../../api/types/WorkflowUpdateStateNodeModelOutputType';

export const WorkflowUpdateStateNodeModelOutputType: core.serialization.Schema<
  WorkflowUpdateStateNodeModelOutputType.Raw,
  ElevenLabs.WorkflowUpdateStateNodeModelOutputType
> = workflowUpdateStateNodeModelOutputType;

export declare namespace WorkflowUpdateStateNodeModelOutputType {
  export type Raw = 'update_state';
}
