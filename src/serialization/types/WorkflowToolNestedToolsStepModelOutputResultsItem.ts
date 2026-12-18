import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolNestedToolsStepModelOutputResultsItemRequest,
  workflowToolNestedToolsStepModelOutputResultsItemResponse,
} from '../../api/types/WorkflowToolNestedToolsStepModelOutputResultsItem';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput';
import type { ConversationHistoryTranscriptOtherToolsResultCommonModel } from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelOutput } from './ConversationHistoryTranscriptSystemToolResultCommonModelOutput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput';

export const WorkflowToolNestedToolsStepModelOutputResultsItem: core.serialization.Schema<
  WorkflowToolNestedToolsStepModelOutputResultsItem.Raw,
  ElevenLabs.WorkflowToolNestedToolsStepModelOutputResultsItem
> = workflowToolNestedToolsStepModelOutputResultsItemResponse;

export declare namespace WorkflowToolNestedToolsStepModelOutputResultsItem {
  export type Raw =
    | ConversationHistoryTranscriptOtherToolsResultCommonModel.Raw
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutput.Raw
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput.Raw
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput.Raw;
}
