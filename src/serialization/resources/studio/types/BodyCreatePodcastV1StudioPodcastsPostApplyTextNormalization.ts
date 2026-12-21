import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization } from '../../../../api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization';

export const BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization: core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization
> = bodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization;

export declare namespace BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off' | 'apply_english';
}
