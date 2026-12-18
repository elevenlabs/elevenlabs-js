import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationVoiceUsageModelRequest,
  conversationVoiceUsageModelResponse,
} from '../../api/types/ConversationVoiceUsageModel';

export const ConversationVoiceUsageModel: core.serialization.Schema<
  ConversationVoiceUsageModel.Raw,
  ElevenLabs.ConversationVoiceUsageModel
> = conversationVoiceUsageModelResponse;

export declare namespace ConversationVoiceUsageModel {
  export interface Raw {
    voice_id: string;
    audio_output_seconds?: number | null;
  }
}
