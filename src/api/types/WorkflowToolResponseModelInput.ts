import * as core from '../../core';
import {
  WorkflowToolResponseModelInputStepsItem,
  workflowToolResponseModelInputStepsItem,
} from './WorkflowToolResponseModelInputStepsItem';

/**
 * A common model for workflow tool responses.
 */
export interface WorkflowToolResponseModelInput {
  steps?: WorkflowToolResponseModelInputStepsItem[];
}
const _workflowToolResponseModelInput = core.serialization.object({});
export const workflowToolResponseModelInput: core.serialization.Schema<
  any,
  WorkflowToolResponseModelInput
> = core.serialization.lazyObject(() =>
  _workflowToolResponseModelInput.extend(
    core.serialization.object({
      steps: core.serialization
        .list(core.serialization.lazy(() => workflowToolResponseModelInputStepsItem))
        .optional(),
    }),
  ),
);
export const workflowToolResponseModelInputResponse = workflowToolResponseModelInput;
export const workflowToolResponseModelInputRequest = workflowToolResponseModelInput;
