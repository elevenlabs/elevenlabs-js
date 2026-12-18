import * as core from '../../../../core';

export const BodyCreatePodcastV1StudioPodcastsPostDurationScale = {
  Short: 'short',
  Default: 'default',
  Long: 'long',
} as const;

export type BodyCreatePodcastV1StudioPodcastsPostDurationScale =
  (typeof BodyCreatePodcastV1StudioPodcastsPostDurationScale)[keyof typeof BodyCreatePodcastV1StudioPodcastsPostDurationScale];

export const bodyCreatePodcastV1StudioPodcastsPostDurationScale: core.serialization.Schema<
  any,
  BodyCreatePodcastV1StudioPodcastsPostDurationScale
> = core.serialization.enum_(['short', 'default', 'long']);
