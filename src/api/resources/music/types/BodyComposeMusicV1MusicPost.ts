import * as core from '../../../../core';
import {
  BodyComposeMusicV1MusicPostCompositionPlan,
  bodyComposeMusicV1MusicPostCompositionPlan,
} from './BodyComposeMusicV1MusicPostCompositionPlan';
import { MusicModelId, musicModelId } from '../../../types/MusicModelId';
import { BodyComposeMusicV1MusicPost } from '../client/requests/BodyComposeMusicV1MusicPost';

export type { BodyComposeMusicV1MusicPost };
/**
 * zurg schema for the BodyComposeMusicV1MusicPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyComposeMusicV1MusicPost = core.serialization.object({
  prompt: core.serialization.string().optional(),
  compositionPlan: core.serialization.property(
    'composition_plan',
    core.serialization.lazy(() => bodyComposeMusicV1MusicPostCompositionPlan).optional(),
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
  signWithC2Pa: core.serialization.property(
    'sign_with_c2pa',
    core.serialization.boolean().optional(),
  ),
});
export const bodyComposeMusicV1MusicPostResponse = bodyComposeMusicV1MusicPost;
export const bodyComposeMusicV1MusicPostRequest = bodyComposeMusicV1MusicPost;
