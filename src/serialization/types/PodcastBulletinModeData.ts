import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastBulletinModeDataRequest,
  podcastBulletinModeDataResponse,
} from '../../api/types/PodcastBulletinModeData';

export const PodcastBulletinModeData: core.serialization.Schema<
  PodcastBulletinModeData.Raw,
  ElevenLabs.PodcastBulletinModeData
> = podcastBulletinModeDataResponse;

export declare namespace PodcastBulletinModeData {
  export interface Raw {
    host_voice_id: string;
  }
}
