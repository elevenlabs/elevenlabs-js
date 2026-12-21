import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowToolResponseModelInputStepsItem } from '../../api/types/WorkflowToolResponseModelInputStepsItem';
import type { WorkflowToolResponseModelInputStepsItem } from './WorkflowToolResponseModelInputStepsItem';

export const WorkflowToolResponseModelInputSteps: core.serialization.Schema<
  WorkflowToolResponseModelInputSteps.Raw,
  ElevenLabs.WorkflowToolResponseModelInputSteps
> = core.serialization.list(core.serialization.lazy(() => workflowToolResponseModelInputStepsItem));

export declare namespace WorkflowToolResponseModelInputSteps {
  export type Raw = WorkflowToolResponseModelInputStepsItem.Raw[];
}
