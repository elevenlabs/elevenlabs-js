import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryElevenAssistantCommonModelRequest,
  conversationHistoryElevenAssistantCommonModelResponse,
} from '../../api/types/ConversationHistoryElevenAssistantCommonModel';

export const ConversationHistoryElevenAssistantCommonModel: core.serialization.Schema<
  ConversationHistoryElevenAssistantCommonModel.Raw,
  ElevenLabs.ConversationHistoryElevenAssistantCommonModel
> = conversationHistoryElevenAssistantCommonModelResponse;

export declare namespace ConversationHistoryElevenAssistantCommonModel {
  export interface Raw {
    is_eleven_assistant?: boolean | null;
  }
}
