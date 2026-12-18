import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastTextSourceRequest,
  podcastTextSourceResponse,
} from '../../api/types/PodcastTextSource';
import type { PodcastTextSourceType } from './PodcastTextSourceType';

export const PodcastTextSource: core.serialization.Schema<
  PodcastTextSource.Raw,
  ElevenLabs.PodcastTextSource
> = podcastTextSourceResponse as unknown as core.serialization.Schema<
  PodcastTextSource.Raw,
  ElevenLabs.PodcastTextSource
>;

export declare namespace PodcastTextSource {
  export interface Raw {
    type: PodcastTextSourceType.Raw;
    text: string;
  }
}
