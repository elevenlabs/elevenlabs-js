import * as core from '../../../../core';
import {
  BodyCreatePodcastV1StudioPodcastsPostMode,
  bodyCreatePodcastV1StudioPodcastsPostMode,
} from './BodyCreatePodcastV1StudioPodcastsPostMode';
import {
  BodyCreatePodcastV1StudioPodcastsPostSource,
  bodyCreatePodcastV1StudioPodcastsPostSource,
} from './BodyCreatePodcastV1StudioPodcastsPostSource';
import { QualityPresetType, qualityPresetType } from '../../../types/QualityPresetType';
import {
  BodyCreatePodcastV1StudioPodcastsPostDurationScale,
  bodyCreatePodcastV1StudioPodcastsPostDurationScale,
} from './BodyCreatePodcastV1StudioPodcastsPostDurationScale';
import {
  BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization,
  bodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization,
} from './BodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization';
import { BodyCreatePodcastV1StudioPodcastsPost } from '../client/requests/BodyCreatePodcastV1StudioPodcastsPost';

export type { BodyCreatePodcastV1StudioPodcastsPost };
/**
 * zurg schema for the BodyCreatePodcastV1StudioPodcastsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreatePodcastV1StudioPodcastsPost = core.serialization.object({
  modelId: core.serialization.property('model_id', core.serialization.string()),
  mode: core.serialization.lazy(() => bodyCreatePodcastV1StudioPodcastsPostMode),
  source: core.serialization.lazy(() => bodyCreatePodcastV1StudioPodcastsPostSource),
  qualityPreset: core.serialization.property(
    'quality_preset',
    core.serialization.lazy(() => qualityPresetType).optional(),
  ),
  durationScale: core.serialization.property(
    'duration_scale',
    core.serialization.lazy(() => bodyCreatePodcastV1StudioPodcastsPostDurationScale).optional(),
  ),
  language: core.serialization.string().optional(),
  intro: core.serialization.string().optional(),
  outro: core.serialization.string().optional(),
  instructionsPrompt: core.serialization.property(
    'instructions_prompt',
    core.serialization.string().optional(),
  ),
  highlights: core.serialization.list(core.serialization.string()).optional(),
  callbackUrl: core.serialization.property('callback_url', core.serialization.string().optional()),
  applyTextNormalization: core.serialization.property(
    'apply_text_normalization',
    core.serialization
      .lazy(() => bodyCreatePodcastV1StudioPodcastsPostApplyTextNormalization)
      .optional(),
  ),
});
export const bodyCreatePodcastV1StudioPodcastsPostResponse = bodyCreatePodcastV1StudioPodcastsPost;
export const bodyCreatePodcastV1StudioPodcastsPostRequest = bodyCreatePodcastV1StudioPodcastsPost;
