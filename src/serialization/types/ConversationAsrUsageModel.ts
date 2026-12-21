import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationAsrUsageModelRequest,
  conversationAsrUsageModelResponse,
} from '../../api/types/ConversationAsrUsageModel';

export const ConversationAsrUsageModel: core.serialization.Schema<
  ConversationAsrUsageModel.Raw,
  ElevenLabs.ConversationAsrUsageModel
> = conversationAsrUsageModelResponse;

export declare namespace ConversationAsrUsageModel {
  export interface Raw {
    asr_model?: string | null;
    total_transcription_calls?: number | null;
    total_audio_input_seconds?: number | null;
  }
}
