import * as core from '../../../../core';

export const BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
  ApplyEnglish: 'apply_english',
} as const;

export type BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization =
  (typeof BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization)[keyof typeof BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization];

export const bodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization: core.serialization.Schema<
  any,
  BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off', 'apply_english']);
