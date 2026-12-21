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

export type ConversationHistoryTranscriptCommonModelInputToolResultsItem =
  | ConversationHistoryTranscriptOtherToolsResultCommonModel
  | ConversationHistoryTranscriptSystemToolResultCommonModelInput
  | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput
  | ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput;

export const conversationHistoryTranscriptCommonModelInputToolResultsItem: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptCommonModelInputToolResultsItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => conversationHistoryTranscriptOtherToolsResultCommonModel),
  core.serialization.lazy(() => conversationHistoryTranscriptSystemToolResultCommonModelInput),
  core.serialization.lazy(
    () => conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput,
  ),
  core.serialization.lazy(() => conversationHistoryTranscriptWorkflowToolsResultCommonModelInput),
]);
export const conversationHistoryTranscriptCommonModelInputToolResultsItemResponse =
  conversationHistoryTranscriptCommonModelInputToolResultsItem;
export const conversationHistoryTranscriptCommonModelInputToolResultsItemRequest =
  conversationHistoryTranscriptCommonModelInputToolResultsItem;
