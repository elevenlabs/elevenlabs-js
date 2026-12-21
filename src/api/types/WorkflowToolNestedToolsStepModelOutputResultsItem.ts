import * as core from '../../core';
import {
  ConversationHistoryTranscriptOtherToolsResultCommonModel,
  conversationHistoryTranscriptOtherToolsResultCommonModel,
} from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import {
  ConversationHistoryTranscriptSystemToolResultCommonModelOutput,
  conversationHistoryTranscriptSystemToolResultCommonModelOutput,
} from './ConversationHistoryTranscriptSystemToolResultCommonModelOutput';
import {
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput,
} from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput';
import {
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput,
} from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput';

export type WorkflowToolNestedToolsStepModelOutputResultsItem =
  | ConversationHistoryTranscriptOtherToolsResultCommonModel
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutput
  | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
  | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput;

export const workflowToolNestedToolsStepModelOutputResultsItem: core.serialization.Schema<
  any,
  WorkflowToolNestedToolsStepModelOutputResultsItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => conversationHistoryTranscriptOtherToolsResultCommonModel),
  core.serialization.lazy(() => conversationHistoryTranscriptSystemToolResultCommonModelOutput),
  core.serialization.lazy(
    () => conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput,
  ),
  core.serialization.lazy(() => conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput),
]);
export const workflowToolNestedToolsStepModelOutputResultsItemResponse =
  workflowToolNestedToolsStepModelOutputResultsItem;
export const workflowToolNestedToolsStepModelOutputResultsItemRequest =
  workflowToolNestedToolsStepModelOutputResultsItem;
