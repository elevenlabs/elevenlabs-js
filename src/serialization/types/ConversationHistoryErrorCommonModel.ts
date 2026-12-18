import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryErrorCommonModelRequest,
  conversationHistoryErrorCommonModelResponse,
} from '../../api/types/ConversationHistoryErrorCommonModel';

export const ConversationHistoryErrorCommonModel: core.serialization.Schema<
  ConversationHistoryErrorCommonModel.Raw,
  ElevenLabs.ConversationHistoryErrorCommonModel
> = conversationHistoryErrorCommonModelResponse;

export declare namespace ConversationHistoryErrorCommonModel {
  export interface Raw {
    code: number;
    reason?: string | null;
  }
}
