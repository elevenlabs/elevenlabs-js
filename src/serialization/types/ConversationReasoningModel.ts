import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationReasoningModelRequest,
  conversationReasoningModelResponse,
} from '../../api/types/ConversationReasoningModel';

export const ConversationReasoningModel: core.serialization.Schema<
  ConversationReasoningModel.Raw,
  ElevenLabs.ConversationReasoningModel
> = conversationReasoningModelResponse;

export declare namespace ConversationReasoningModel {
  export interface Raw {
    summary?: string | null;
    provider_redact?: boolean | null;
  }
}
