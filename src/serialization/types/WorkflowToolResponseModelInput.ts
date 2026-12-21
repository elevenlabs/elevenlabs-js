import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolResponseModelInputRequest,
  workflowToolResponseModelInputResponse,
} from '../../api/types/WorkflowToolResponseModelInput';
import type { WorkflowToolResponseModelInputStepsItem } from './WorkflowToolResponseModelInputStepsItem';

export const WorkflowToolResponseModelInput: core.serialization.Schema<
  WorkflowToolResponseModelInput.Raw,
  ElevenLabs.WorkflowToolResponseModelInput
> = workflowToolResponseModelInputResponse;

export declare namespace WorkflowToolResponseModelInput {
  export interface Raw {
    steps?: WorkflowToolResponseModelInputStepsItem.Raw[] | null;
  }
}
