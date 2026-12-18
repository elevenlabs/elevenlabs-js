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

export type ConversationHistoryTranscriptResponseModelToolResultsItem =
  | ConversationHistoryTranscriptOtherToolsResultCommonModel
  | ConversationHistoryTranscriptSystemToolResultCommonModelOutput
  | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput
  | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput;

export const conversationHistoryTranscriptResponseModelToolResultsItem: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptResponseModelToolResultsItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => conversationHistoryTranscriptOtherToolsResultCommonModel),
  core.serialization.lazy(() => conversationHistoryTranscriptSystemToolResultCommonModelOutput),
  core.serialization.lazy(
    () => conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput,
  ),
  core.serialization.lazy(() => conversationHistoryTranscriptWorkflowToolsResultCommonModelOutput),
]);
export const conversationHistoryTranscriptResponseModelToolResultsItemResponse =
  conversationHistoryTranscriptResponseModelToolResultsItem;
export const conversationHistoryTranscriptResponseModelToolResultsItemRequest =
  conversationHistoryTranscriptResponseModelToolResultsItem;
