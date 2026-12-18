import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { podcastUrlSourceType } from '../../api/types/PodcastUrlSourceType';

export const PodcastUrlSourceType: core.serialization.Schema<
  PodcastUrlSourceType.Raw,
  ElevenLabs.PodcastUrlSourceType
> = podcastUrlSourceType;

export declare namespace PodcastUrlSourceType {
  export type Raw = 'url';
}
