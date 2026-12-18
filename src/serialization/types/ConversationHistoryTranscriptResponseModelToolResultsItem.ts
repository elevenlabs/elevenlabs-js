import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptResponseModelToolResultsItemRequest,
  conversationHistoryTranscriptResponseModelToolResultsItemResponse,
} from '../../api/types/ConversationHistoryTranscriptResponseModelToolResultsItem';
import type { ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput } from './ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput';
import type { ConversationHistoryTranscriptOtherToolsResultCommonModel } from './ConversationHistoryTranscriptOtherToolsResultCommonModel';
import type { ConversationHistoryTranscriptSystemToolResultCommonModelOutput } from './ConversationHistoryTranscriptSystemToolResultCommonModelOutput';
import type { ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput } from './ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput';

export const ConversationHistoryTranscriptResponseModelToolResultsItem: core.serialization.Schema<
  ConversationHistoryTranscriptResponseModelToolResultsItem.Raw,
  ElevenLabs.ConversationHistoryTranscriptResponseModelToolResultsItem
> = conversationHistoryTranscriptResponseModelToolResultsItemResponse;

export declare namespace ConversationHistoryTranscriptResponseModelToolResultsItem {
  export type Raw =
    | ConversationHistoryTranscriptOtherToolsResultCommonModel.Raw
    | ConversationHistoryTranscriptSystemToolResultCommonModelOutput.Raw
    | ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput.Raw
    | ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput.Raw;
}
