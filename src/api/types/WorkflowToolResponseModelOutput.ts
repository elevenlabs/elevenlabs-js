import * as core from '../../core';
import {
  WorkflowToolResponseModelOutputStepsItem,
  workflowToolResponseModelOutputStepsItem,
} from './WorkflowToolResponseModelOutputStepsItem';

/**
 * A common model for workflow tool responses.
 */
export interface WorkflowToolResponseModelOutput {
  steps?: WorkflowToolResponseModelOutputStepsItem[];
}
const _workflowToolResponseModelOutput = core.serialization.object({});
export const workflowToolResponseModelOutput: core.serialization.Schema<
  any,
  WorkflowToolResponseModelOutput
> = core.serialization.lazyObject(() =>
  _workflowToolResponseModelOutput.extend(
    core.serialization.object({
      steps: core.serialization
        .list(core.serialization.lazy(() => workflowToolResponseModelOutputStepsItem))
        .optional(),
    }),
  ),
);
export const workflowToolResponseModelOutputResponse = workflowToolResponseModelOutput;
export const workflowToolResponseModelOutputRequest = workflowToolResponseModelOutput;
