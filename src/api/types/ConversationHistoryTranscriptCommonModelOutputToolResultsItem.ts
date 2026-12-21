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

export type ConversationHistoryTranscriptCommonModelOutputToolResultsItem =
  | ConversationHistoryTranscriptOtherToolsResultCommonModel
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutput
  | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
  | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput;

export const conversationHistoryTranscriptCommonModelOutputToolResultsItem: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptCommonModelOutputToolResultsItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => conversationHistoryTranscriptOtherToolsResultCommonModel),
  core.serialization.lazy(() => conversationHistoryTranscriptSystemToolResultCommonModelOutput),
  core.serialization.lazy(
    () => conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput,
  ),
  core.serialization.lazy(() => conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput),
]);
export const conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse =
  conversationHistoryTranscriptCommonModelOutputToolResultsItem;
export const conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest =
  conversationHistoryTranscriptCommonModelOutputToolResultsItem;
