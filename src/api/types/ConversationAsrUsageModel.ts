import * as core from '../../core';

/**
 * Aggregated ASR usage for a conversation (analytics-only, not billing).
 */
export interface ConversationAsrUsageModel {
  asrModel?: string;
  totalTranscriptionCalls?: number;
  totalAudioInputSeconds?: number;
}
/**
 * zurg schema for the ConversationAsrUsageModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationAsrUsageModel: core.serialization.Schema<any, ConversationAsrUsageModel> =
  core.serialization.object({
    asrModel: core.serialization.property('asr_model', core.serialization.string().optional()),
    totalTranscriptionCalls: core.serialization.property(
      'total_transcription_calls',
      core.serialization.number().optional(),
    ),
    totalAudioInputSeconds: core.serialization.property(
      'total_audio_input_seconds',
      core.serialization.number().optional(),
    ),
  });
export const conversationAsrUsageModelResponse = conversationAsrUsageModel;
export const conversationAsrUsageModelRequest = conversationAsrUsageModel;
