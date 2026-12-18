import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateMusicFinetuneV1MusicFinetunesPostRequest,
  bodyCreateMusicFinetuneV1MusicFinetunesPostResponse,
} from '../../../../../../api/resources/music/resources/finetunes/types/BodyCreateMusicFinetuneV1MusicFinetunesPost';
import type { MusicModelId } from '../../../../../types/MusicModelId';
import type { CreateFinetunesRequestVisibility } from './CreateFinetunesRequestVisibility';

export const BodyCreateMusicFinetuneV1MusicFinetunesPost: core.serialization.Schema<
  BodyCreateMusicFinetuneV1MusicFinetunesPost.Raw,
  ElevenLabs.music.finetunes.BodyCreateMusicFinetuneV1MusicFinetunesPost
> = bodyCreateMusicFinetuneV1MusicFinetunesPostResponse;

export declare namespace BodyCreateMusicFinetuneV1MusicFinetunesPost {
  export interface Raw {
    name: string;
    primary_genre: string;
    files?: core.file.Uploadable[] | null;
    tags?: string[] | null;
    visibility?: CreateFinetunesRequestVisibility.Raw | null;
    model_id?: MusicModelId.Raw | null;
  }
}
