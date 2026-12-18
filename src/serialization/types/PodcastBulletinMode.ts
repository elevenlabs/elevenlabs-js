import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastBulletinModeRequest,
  podcastBulletinModeResponse,
} from '../../api/types/PodcastBulletinMode';
import type { PodcastBulletinModeData } from './PodcastBulletinModeData';

export const PodcastBulletinMode: core.serialization.Schema<
  PodcastBulletinMode.Raw,
  ElevenLabs.PodcastBulletinMode
> = podcastBulletinModeResponse;

export declare namespace PodcastBulletinMode {
  export interface Raw {
    bulletin: PodcastBulletinModeData.Raw;
  }
}
