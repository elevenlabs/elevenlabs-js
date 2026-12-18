import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowToolResponseModelOutputStepsItem } from '../../api/types/WorkflowToolResponseModelOutputStepsItem';
import type { WorkflowToolResponseModelOutputStepsItem } from './WorkflowToolResponseModelOutputStepsItem';

export const WorkflowToolResponseModelOutputSteps: core.serialization.Schema<
  WorkflowToolResponseModelOutputSteps.Raw,
  ElevenLabs.WorkflowToolResponseModelOutputSteps
> = core.serialization.list(
  core.serialization.lazy(() => workflowToolResponseModelOutputStepsItem),
);

export declare namespace WorkflowToolResponseModelOutputSteps {
  export type Raw = WorkflowToolResponseModelOutputStepsItem.Raw[];
}
