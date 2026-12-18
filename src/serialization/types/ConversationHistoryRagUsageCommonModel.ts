import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryRagUsageCommonModelRequest,
  conversationHistoryRagUsageCommonModelResponse,
} from '../../api/types/ConversationHistoryRagUsageCommonModel';

export const ConversationHistoryRagUsageCommonModel: core.serialization.Schema<
  ConversationHistoryRagUsageCommonModel.Raw,
  ElevenLabs.ConversationHistoryRagUsageCommonModel
> = conversationHistoryRagUsageCommonModelResponse;

export declare namespace ConversationHistoryRagUsageCommonModel {
  export interface Raw {
    usage_count: number;
    embedding_model: string;
  }
}
