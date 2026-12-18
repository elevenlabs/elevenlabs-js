import * as core from '../../../../core';
import {
  BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan,
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan,
} from './BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan';
import { MusicModelId, musicModelId } from '../../../types/MusicModelId';
import { BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost } from '../client/requests/BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost';

export type { BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost };
/**
 * zurg schema for the BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost =
  core.serialization.object({
    prompt: core.serialization.string().optional(),
    compositionPlan: core.serialization.property(
      'composition_plan',
      core.serialization
        .lazy(
          () =>
            bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan,
        )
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
    withTimestamps: core.serialization.property(
      'with_timestamps',
      core.serialization.boolean().optional(),
    ),
    withWaveformVisual: core.serialization.property(
      'with_waveform_visual',
      core.serialization.boolean().optional(),
    ),
  });
export const bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostResponse =
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost;
export const bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostRequest =
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPost;
