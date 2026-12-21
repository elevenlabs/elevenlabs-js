import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyStreamComposedMusicV1MusicStreamPostRequest,
  bodyStreamComposedMusicV1MusicStreamPostResponse,
} from '../../../../api/resources/music/types/BodyStreamComposedMusicV1MusicStreamPost';
import type { MusicModelId } from '../../../types/MusicModelId';
import type { BodyStreamComposedMusicV1MusicStreamPostCompositionPlan } from './BodyStreamComposedMusicV1MusicStreamPostCompositionPlan';

export const BodyStreamComposedMusicV1MusicStreamPost: core.serialization.Schema<
  BodyStreamComposedMusicV1MusicStreamPost.Raw,
  ElevenLabs.music.BodyStreamComposedMusicV1MusicStreamPost
> = bodyStreamComposedMusicV1MusicStreamPostResponse as unknown as core.serialization.Schema<
  BodyStreamComposedMusicV1MusicStreamPost.Raw,
  ElevenLabs.music.BodyStreamComposedMusicV1MusicStreamPost
>;

export declare namespace BodyStreamComposedMusicV1MusicStreamPost {
  export interface Raw {
    prompt?: string | null;
    composition_plan?: BodyStreamComposedMusicV1MusicStreamPostCompositionPlan.Raw | null;
    music_length_ms?: number | null;
    model_id?: MusicModelId.Raw | null;
    seed?: number | null;
    force_instrumental?: boolean | null;
    finetune_id?: string | null;
    finetune_strength?: number | null;
    store_for_inpainting?: boolean | null;
  }
}
