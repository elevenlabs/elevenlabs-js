import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyCreatePodcastV1StudioPodcastsPostDurationScale } from '../../../../api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostDurationScale';

export const BodyCreatePodcastV1StudioPodcastsPostDurationScale: core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPostDurationScale.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPostDurationScale
> = bodyCreatePodcastV1StudioPodcastsPostDurationScale;

export declare namespace BodyCreatePodcastV1StudioPodcastsPostDurationScale {
  export type Raw = 'short' | 'default' | 'long';
}
