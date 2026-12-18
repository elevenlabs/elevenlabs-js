import * as core from '../../core';
import { PodcastBulletinModeData, podcastBulletinModeData } from './PodcastBulletinModeData';

export interface PodcastBulletinMode {
  bulletin: PodcastBulletinModeData;
}
/**
 * zurg schema for the PodcastBulletinMode model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastBulletinMode: core.serialization.Schema<any, PodcastBulletinMode> =
  core.serialization.object({
    bulletin: core.serialization.lazy(() => podcastBulletinModeData),
  });
export const podcastBulletinModeResponse = podcastBulletinMode;
export const podcastBulletinModeRequest = podcastBulletinMode;
