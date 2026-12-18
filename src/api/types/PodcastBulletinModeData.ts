import * as core from '../../core';

export interface PodcastBulletinModeData {
  /** The ID of the host voice. */
  hostVoiceId: string;
}
/**
 * zurg schema for the PodcastBulletinModeData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastBulletinModeData: core.serialization.Schema<any, PodcastBulletinModeData> =
  core.serialization.object({
    hostVoiceId: core.serialization.property('host_voice_id', core.serialization.string()),
  });
export const podcastBulletinModeDataResponse = podcastBulletinModeData;
export const podcastBulletinModeDataRequest = podcastBulletinModeData;
