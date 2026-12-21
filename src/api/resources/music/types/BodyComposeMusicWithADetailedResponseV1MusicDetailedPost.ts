import * as core from '../../../../core';
import {
  BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan,
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan,
} from './BodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan';
import { MusicModelId, musicModelId } from '../../../types/MusicModelId';
import { BodyComposeMusicWithADetailedResponseV1MusicDetailedPost } from '../client/requests/BodyComposeMusicWithADetailedResponseV1MusicDetailedPost';

export type { BodyComposeMusicWithADetailedResponseV1MusicDetailedPost };
/**
 * zurg schema for the BodyComposeMusicWithADetailedResponseV1MusicDetailedPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyComposeMusicWithADetailedResponseV1MusicDetailedPost = core.serialization.object({
  prompt: core.serialization.string().optional(),
  compositionPlan: core.serialization.property(
    'composition_plan',
    core.serialization
      .lazy(() => bodyComposeMusicWithADetailedResponseV1MusicDetailedPostCompositionPlan)
      .optional(),
  ),
  musicLengthMs: core.serialization.property(
    'music_length_ms',
    core.serialization.number().optional(),
  ),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => musicModelId).optional(),
  ),
  seed: core.serialization.number().optional(),
  forceInstrumental: core.serialization.property(
    'force_instrumental',
    core.serialization.boolean().optional(),
  ),
  finetuneId: core.serialization.property('finetune_id', core.serialization.string().optional()),
  finetuneStrength: core.serialization.property(
    'finetune_strength',
    core.serialization.number().optional(),
  ),
  respectSectionsDurations: core.serialization.property(
    'respect_sections_durations',
    core.serialization.boolean().optional(),
  ),
  storeForInpainting: core.serialization.property(
    'store_for_inpainting',
    core.serialization.boolean().optional(),
  ),
  withTimestamps: core.serialization.property(
    'with_timestamps',
    core.serialization.boolean().optional(),
  ),
  withWaveformVisual: core.serialization.property(
    'with_waveform_visual',
    core.serialization.boolean().optional(),
  ),
  signWithC2Pa: core.serialization.property(
    'sign_with_c2pa',
    core.serialization.boolean().optional(),
  ),
});
export const bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse =
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPost;
export const bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest =
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPost;
