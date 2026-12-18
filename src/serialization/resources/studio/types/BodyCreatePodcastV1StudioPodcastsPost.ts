import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreatePodcastV1StudioPodcastsPostRequest,
  bodyCreatePodcastV1StudioPodcastsPostResponse,
} from '../../../../api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPost';
import type { QualityPresetType } from '../../../types/QualityPresetType';
import type { BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization } from './BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization';
import type { BodyCreatePodcastV1StudioPodcastsPostDurationScale } from './BodyCreatePodcastV1StudioPodcastsPostDurationScale';
import type { BodyCreatePodcastV1StudioPodcastsPostMode } from './BodyCreatePodcastV1StudioPodcastsPostMode';
import type { BodyCreatePodcastV1StudioPodcastsPostSource } from './BodyCreatePodcastV1StudioPodcastsPostSource';

export const BodyCreatePodcastV1StudioPodcastsPost: core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPost.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPost
> = bodyCreatePodcastV1StudioPodcastsPostResponse as unknown as core.serialization.Schema<
  BodyCreatePodcastV1StudioPodcastsPost.Raw,
  ElevenLabs.studio.BodyCreatePodcastV1StudioPodcastsPost
>;

export declare namespace BodyCreatePodcastV1StudioPodcastsPost {
  export interface Raw {
    model_id: string;
    mode: BodyCreatePodcastV1StudioPodcastsPostMode.Raw;
    source: BodyCreatePodcastV1StudioPodcastsPostSource.Raw;
    quality_preset?: QualityPresetType.Raw | null;
    duration_scale?: BodyCreatePodcastV1StudioPodcastsPostDurationScale.Raw | null;
    language?: string | null;
    intro?: string | null;
    outro?: string | null;
    instructions_prompt?: string | null;
    highlights?: string[] | null;
    callback_url?: string | null;
    apply_text_normalization?: BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization.Raw | null;
  }
}
