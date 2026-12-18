import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { podcastTextSourceType } from '../../api/types/PodcastTextSourceType';

export const PodcastTextSourceType: core.serialization.Schema<
  PodcastTextSourceType.Raw,
  ElevenLabs.PodcastTextSourceType
> = podcastTextSourceType;

export declare namespace PodcastTextSourceType {
  export type Raw = 'text';
}
