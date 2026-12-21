import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowUnconditionalModelOutputRequest,
  workflowUnconditionalModelOutputResponse,
} from '../../api/types/WorkflowUnconditionalModelOutput';
import type { WorkflowUnconditionalModelOutputType } from './WorkflowUnconditionalModelOutputType';

export const WorkflowUnconditionalModelOutput: core.serialization.Schema<
  WorkflowUnconditionalModelOutput.Raw,
  ElevenLabs.WorkflowUnconditionalModelOutput
> = workflowUnconditionalModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowUnconditionalModelOutput.Raw,
  ElevenLabs.WorkflowUnconditionalModelOutput
>;

export declare namespace WorkflowUnconditionalModelOutput {
  export interface Raw {
    label: string | null;
    type: WorkflowUnconditionalModelOutputType.Raw;
  }
}
