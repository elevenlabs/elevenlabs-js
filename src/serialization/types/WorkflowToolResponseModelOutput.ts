import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolResponseModelOutputRequest,
  workflowToolResponseModelOutputResponse,
} from '../../api/types/WorkflowToolResponseModelOutput';
import type { WorkflowToolResponseModelOutputStepsItem } from './WorkflowToolResponseModelOutputStepsItem';

export const WorkflowToolResponseModelOutput: core.serialization.Schema<
  WorkflowToolResponseModelOutput.Raw,
  ElevenLabs.WorkflowToolResponseModelOutput
> = workflowToolResponseModelOutputResponse;

export declare namespace WorkflowToolResponseModelOutput {
  export interface Raw {
    steps?: WorkflowToolResponseModelOutputStepsItem.Raw[] | null;
  }
}
