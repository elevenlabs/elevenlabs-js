import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastUrlSourceRequest,
  podcastUrlSourceResponse,
} from '../../api/types/PodcastUrlSource';
import type { PodcastUrlSourceType } from './PodcastUrlSourceType';

export const PodcastUrlSource: core.serialization.Schema<
  PodcastUrlSource.Raw,
  ElevenLabs.PodcastUrlSource
> = podcastUrlSourceResponse as unknown as core.serialization.Schema<
  PodcastUrlSource.Raw,
  ElevenLabs.PodcastUrlSource
>;

export declare namespace PodcastUrlSource {
  export interface Raw {
    type: PodcastUrlSourceType.Raw;
    url: string;
  }
}
