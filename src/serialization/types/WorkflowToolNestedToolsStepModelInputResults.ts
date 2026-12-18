import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowToolNestedToolsStepModelInputResultsItem } from '../../api/types/WorkflowToolNestedToolsStepModelInputResultsItem';
import type { WorkflowToolNestedToolsStepModelInputResultsItem } from './WorkflowToolNestedToolsStepModelInputResultsItem';

export const WorkflowToolNestedToolsStepModelInputResults: core.serialization.Schema<
  WorkflowToolNestedToolsStepModelInputResults.Raw,
  ElevenLabs.WorkflowToolNestedToolsStepModelInputResults
> = core.serialization.list(
  core.serialization.lazy(() => workflowToolNestedToolsStepModelInputResultsItem),
);

export declare namespace WorkflowToolNestedToolsStepModelInputResults {
  export type Raw = WorkflowToolNestedToolsStepModelInputResultsItem.Raw[];
}
