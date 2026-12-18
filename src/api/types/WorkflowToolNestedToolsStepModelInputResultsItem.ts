import * as core from '../../core';
import {
  ConversationHistoryTranscriptOtherToolsResultCommonModel,
  conversationHistoryTranscriptOtherToolsResultCommonModel,
} from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import {
  ConversationHistoryTranscriptSystemToolResultCommonModelInput,
  conversationHistoryTranscriptSystemToolResultCommonModelInput,
} from './ConversationHistoryTranscriptSystemToolResultCommonModelInput';
import {
  ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput,
} from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput';
import {
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput,
  conversationHistoryTranscriptWorkflowToolsResultCommonModelInput,
} from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput';

export type WorkflowToolNestedToolsStepModelInputResultsItem =
  | ConversationHistoryTranscriptOtherToolsResultCommonModel
  | ConversationHistoryTranscriptSystemToolResultCommonModelInput
  | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput
  | ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput;

export const workflowToolNestedToolsStepModelInputResultsItem: core.serialization.Schema<
  any,
  WorkflowToolNestedToolsStepModelInputResultsItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => conversationHistoryTranscriptOtherToolsResultCommonModel),
  core.serialization.lazy(() => conversationHistoryTranscriptSystemToolResultCommonModelInput),
  core.serialization.lazy(
    () => conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput,
  ),
  core.serialization.lazy(() => conversationHistoryTranscriptWorkflowToolsResultCommonModelInput),
]);
export const workflowToolNestedToolsStepModelInputResultsItemResponse =
  workflowToolNestedToolsStepModelInputResultsItem;
export const workflowToolNestedToolsStepModelInputResultsItemRequest =
  workflowToolNestedToolsStepModelInputResultsItem;
