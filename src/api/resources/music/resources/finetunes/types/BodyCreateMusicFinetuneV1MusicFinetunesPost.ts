import * as core from '../../../../../../core';
import {
  CreateFinetunesRequestVisibility,
  createFinetunesRequestVisibility,
} from './CreateFinetunesRequestVisibility';
import { MusicModelId, musicModelId } from '../../../../../types/MusicModelId';

export interface BodyCreateMusicFinetuneV1MusicFinetunesPost {
  /** Name for the finetune (5-200 characters). */
  name: string;
  /** Primary musical genre of the finetune. */
  primaryGenre: string;
  /** Audio files to train on. */
  files?: core.file.Uploadable[];
  /** Tags to associate with the finetune. */
  tags?: string[];
  /** Finetune visibility. Only 'private' and 'workspace' can be set. */
  visibility?: CreateFinetunesRequestVisibility;
  modelId?: MusicModelId;
}
/**
 * zurg schema for the BodyCreateMusicFinetuneV1MusicFinetunesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateMusicFinetuneV1MusicFinetunesPost: core.serialization.Schema<
  any,
  BodyCreateMusicFinetuneV1MusicFinetunesPost
> = core.serialization.object({
  name: core.serialization.string(),
  primaryGenre: core.serialization.property('primary_genre', core.serialization.string()),
  files: core.serialization
    .list(
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >,
    )
    .optional(),
  tags: core.serialization.list(core.serialization.string()).optional(),
  visibility: core.serialization.lazy(() => createFinetunesRequestVisibility).optional(),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => musicModelId).optional(),
  ),
});
export const bodyCreateMusicFinetuneV1MusicFinetunesPostResponse =
  bodyCreateMusicFinetuneV1MusicFinetunesPost;
export const bodyCreateMusicFinetuneV1MusicFinetunesPostRequest =
  bodyCreateMusicFinetuneV1MusicFinetunesPost;
