import * as core from '../../core';

export interface ConversationVoiceUsageModel {
  voiceId: string;
  audioOutputSeconds?: number;
}
/**
 * zurg schema for the ConversationVoiceUsageModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationVoiceUsageModel: core.serialization.Schema<
  any,
  ConversationVoiceUsageModel
> = core.serialization.object({
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  audioOutputSeconds: core.serialization.property(
    'audio_output_seconds',
    core.serialization.number().optional(),
  ),
});
export const conversationVoiceUsageModelResponse = conversationVoiceUsageModel;
export const conversationVoiceUsageModelRequest = conversationVoiceUsageModel;
