import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest,
  conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse,
} from '../../api/types/ConversationHistoryTranscriptCommonModelOutputToolResultsItem';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput';
import type { ConversationHistoryTranscriptOtherToolsResultCommonModel } from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelOutput } from './ConversationHistoryTranscriptSystemToolResultCommonModelOutput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput';

export const ConversationHistoryTranscriptCommonModelOutputToolResultsItem: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelOutputToolResultsItem.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelOutputToolResultsItem
> = conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse;

export declare namespace ConversationHistoryTranscriptCommonModelOutputToolResultsItem {
  export type Raw =
    | ConversationHistoryTranscriptOtherToolsResultCommonModel.Raw
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutput.Raw
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput.Raw
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput.Raw;
}
