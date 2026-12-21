import * as core from '../../core';

export interface PodcastConversationModeData {
  /** The ID of the host voice. */
  hostVoiceId: string;
  /** The ID of the guest voice. */
  guestVoiceId: string;
}
/**
 * zurg schema for the PodcastConversationModeData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastConversationModeData: core.serialization.Schema<
  any,
  PodcastConversationModeData
> = core.serialization.object({
  hostVoiceId: core.serialization.property('host_voice_id', core.serialization.string()),
  guestVoiceId: core.serialization.property('guest_voice_id', core.serialization.string()),
});
export const podcastConversationModeDataResponse = podcastConversationModeData;
export const podcastConversationModeDataRequest = podcastConversationModeData;
