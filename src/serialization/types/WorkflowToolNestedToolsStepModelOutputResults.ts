import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowToolNestedToolsStepModelOutputResultsItem } from '../../api/types/WorkflowToolNestedToolsStepModelOutputResultsItem';
import type { WorkflowToolNestedToolsStepModelOutputResultsItem } from './WorkflowToolNestedToolsStepModelOutputResultsItem';

export const WorkflowToolNestedToolsStepModelOutputResults: core.serialization.Schema<
  WorkflowToolNestedToolsStepModelOutputResults.Raw,
  ElevenLabs.WorkflowToolNestedToolsStepModelOutputResults
> = core.serialization.list(
  core.serialization.lazy(() => workflowToolNestedToolsStepModelOutputResultsItem),
);

export declare namespace WorkflowToolNestedToolsStepModelOutputResults {
  export type Raw = WorkflowToolNestedToolsStepModelOutputResultsItem.Raw[];
}
