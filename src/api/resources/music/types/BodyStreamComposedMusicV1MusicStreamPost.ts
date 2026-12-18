import * as core from '../../../../core';
import {
  BodyStreamComposedMusicV1MusicStreamPostCompositionPlan,
  bodyStreamComposedMusicV1MusicStreamPostCompositionPlan,
} from './BodyStreamComposedMusicV1MusicStreamPostCompositionPlan';
import { MusicModelId, musicModelId } from '../../../types/MusicModelId';
import { BodyStreamComposedMusicV1MusicStreamPost } from '../client/requests/BodyStreamComposedMusicV1MusicStreamPost';

export type { BodyStreamComposedMusicV1MusicStreamPost };
/**
 * zurg schema for the BodyStreamComposedMusicV1MusicStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyStreamComposedMusicV1MusicStreamPost = core.serialization.object({
  prompt: core.serialization.string().optional(),
  compositionPlan: core.serialization.property(
    'composition_plan',
    core.serialization
      .lazy(() => bodyStreamComposedMusicV1MusicStreamPostCompositionPlan)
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
  storeForInpainting: core.serialization.property(
    'store_for_inpainting',
    core.serialization.boolean().optional(),
  ),
});
export const bodyStreamComposedMusicV1MusicStreamPostResponse =
  bodyStreamComposedMusicV1MusicStreamPost;
export const bodyStreamComposedMusicV1MusicStreamPostRequest =
  bodyStreamComposedMusicV1MusicStreamPost;
