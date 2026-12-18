import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationTtsUsageModelRequest,
  conversationTtsUsageModelResponse,
} from '../../api/types/ConversationTtsUsageModel';
import type { ConversationVoiceUsageModel } from './ConversationVoiceUsageModel';

export const ConversationTtsUsageModel: core.serialization.Schema<
  ConversationTtsUsageModel.Raw,
  ElevenLabs.ConversationTtsUsageModel
> = conversationTtsUsageModelResponse;

export declare namespace ConversationTtsUsageModel {
  export interface Raw {
    primary_tts_model?: string | null;
    total_audio_output_seconds?: number | null;
    total_characters?: number | null;
    per_voice_usage?: ConversationVoiceUsageModel.Raw[] | null;
  }
}
