import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptCommonModelInputToolResultsItemRequest,
  conversationHistoryTranscriptCommonModelInputToolResultsItemResponse,
} from '../../api/types/ConversationHistoryTranscriptCommonModelInputToolResultsItem';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput';
import type { ConversationHistoryTranscriptOtherToolsResultCommonModel } from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelInput } from './ConversationHistoryTranscriptSystemToolResultCommonModelInput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput';

export const ConversationHistoryTranscriptCommonModelInputToolResultsItem: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelInputToolResultsItem.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelInputToolResultsItem
> = conversationHistoryTranscriptCommonModelInputToolResultsItemResponse;

export declare namespace ConversationHistoryTranscriptCommonModelInputToolResultsItem {
  export type Raw =
    | ConversationHistoryTranscriptOtherToolsResultCommonModel.Raw
    | ConversationHistoryTranscriptSystemToolResultCommonModelInput.Raw
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelInput.Raw
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelInput.Raw;
}
