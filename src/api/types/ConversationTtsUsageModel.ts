import * as core from '../../core';
import {
  ConversationVoiceUsageModel,
  conversationVoiceUsageModel,
} from './ConversationVoiceUsageModel';

/**
 * Aggregated TTS usage for a conversation (analytics-only, not billing).
 */
export interface ConversationTtsUsageModel {
  primaryTtsModel?: string;
  totalAudioOutputSeconds?: number;
  totalCharacters?: number;
  perVoiceUsage?: ConversationVoiceUsageModel[];
}
/**
 * zurg schema for the ConversationTtsUsageModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationTtsUsageModel: core.serialization.Schema<any, ConversationTtsUsageModel> =
  core.serialization.object({
    primaryTtsModel: core.serialization.property(
      'primary_tts_model',
      core.serialization.string().optional(),
    ),
    totalAudioOutputSeconds: core.serialization.property(
      'total_audio_output_seconds',
      core.serialization.number().optional(),
    ),
    totalCharacters: core.serialization.property(
      'total_characters',
      core.serialization.number().optional(),
    ),
    perVoiceUsage: core.serialization.property(
      'per_voice_usage',
      core.serialization
        .list(core.serialization.lazy(() => conversationVoiceUsageModel))
        .optional(),
    ),
  });
export const conversationTtsUsageModelResponse = conversationTtsUsageModel;
export const conversationTtsUsageModelRequest = conversationTtsUsageModel;
