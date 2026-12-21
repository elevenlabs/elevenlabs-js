import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowUnconditionalModelOutputType } from '../../api/types/WorkflowUnconditionalModelOutputType';

export const WorkflowUnconditionalModelOutputType: core.serialization.Schema<
  WorkflowUnconditionalModelOutputType.Raw,
  ElevenLabs.WorkflowUnconditionalModelOutputType
> = workflowUnconditionalModelOutputType;

export declare namespace WorkflowUnconditionalModelOutputType {
  export type Raw = 'unconditional';
}
