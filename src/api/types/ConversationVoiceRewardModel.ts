import * as core from '../../core';

export interface ConversationVoiceRewardModel {
  voiceId: string;
  rewardUsdCents: number;
}
/**
 * zurg schema for the ConversationVoiceRewardModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationVoiceRewardModel: core.serialization.Schema<
  any,
  ConversationVoiceRewardModel
> = core.serialization.object({
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  rewardUsdCents: core.serialization.property('reward_usd_cents', core.serialization.number()),
});
export const conversationVoiceRewardModelResponse = conversationVoiceRewardModel;
export const conversationVoiceRewardModelRequest = conversationVoiceRewardModel;
