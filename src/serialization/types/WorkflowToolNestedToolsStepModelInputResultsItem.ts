import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolNestedToolsStepModelInputResultsItemRequest,
  workflowToolNestedToolsStepModelInputResultsItemResponse,
} from '../../api/types/WorkflowToolNestedToolsStepModelInputResultsItem';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput';
import type { ConversationHistoryTranscriptOtherToolsResultCommonModel } from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelInput } from './ConversationHistoryTranscriptSystemToolResultCommonModelInput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput';

export const WorkflowToolNestedToolsStepModelInputResultsItem: core.serialization.Schema<
  WorkflowToolNestedToolsStepModelInputResultsItem.Raw,
  ElevenLabs.WorkflowToolNestedToolsStepModelInputResultsItem
> = workflowToolNestedToolsStepModelInputResultsItemResponse;

export declare namespace WorkflowToolNestedToolsStepModelInputResultsItem {
  export type Raw =
    | ConversationHistoryTranscriptOtherToolsResultCommonModel.Raw
    | ConversationHistoryTranscriptSystemToolResultCommonModelInput.Raw
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput.Raw
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput.Raw;
}
