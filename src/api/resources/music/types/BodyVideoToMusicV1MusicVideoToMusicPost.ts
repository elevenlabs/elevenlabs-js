import * as core from '../../../../core';
import { MusicModelId, musicModelId } from '../../../types/MusicModelId';
import { BodyVideoToMusicV1MusicVideoToMusicPost } from '../client/requests/BodyVideoToMusicV1MusicVideoToMusicPost';

export type { BodyVideoToMusicV1MusicVideoToMusicPost };
/**
 * zurg schema for the BodyVideoToMusicV1MusicVideoToMusicPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyVideoToMusicV1MusicVideoToMusicPost = core.serialization.object({
  videos: core.serialization.list(
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >,
  ),
  description: core.serialization.string().optional(),
  tags: core.serialization.list(core.serialization.string()).optional(),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => musicModelId).optional(),
  ),
  addSfx: core.serialization.property('add_sfx', core.serialization.boolean().optional()),
  separateTracks: core.serialization.property(
    'separate_tracks',
    core.serialization.boolean().optional(),
  ),
  useAudioAsReference: core.serialization.property(
    'use_audio_as_reference',
    core.serialization.boolean().optional(),
  ),
  finetuneId: core.serialization.property('finetune_id', core.serialization.string().optional()),
  finetuneStrength: core.serialization.property(
    'finetune_strength',
    core.serialization.number().optional(),
  ),
  signWithC2Pa: core.serialization.property(
    'sign_with_c2pa',
    core.serialization.boolean().optional(),
  ),
});
export const bodyVideoToMusicV1MusicVideoToMusicPostResponse =
  bodyVideoToMusicV1MusicVideoToMusicPost;
export const bodyVideoToMusicV1MusicVideoToMusicPostRequest =
  bodyVideoToMusicV1MusicVideoToMusicPost;
