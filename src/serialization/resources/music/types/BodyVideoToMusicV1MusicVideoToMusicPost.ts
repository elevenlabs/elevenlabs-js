import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyVideoToMusicV1MusicVideoToMusicPostRequest,
  bodyVideoToMusicV1MusicVideoToMusicPostResponse,
} from '../../../../api/resources/music/types/BodyVideoToMusicV1MusicVideoToMusicPost';
import type { MusicModelId } from '../../../types/MusicModelId';

export const BodyVideoToMusicV1MusicVideoToMusicPost: core.serialization.Schema<
  BodyVideoToMusicV1MusicVideoToMusicPost.Raw,
  ElevenLabs.music.BodyVideoToMusicV1MusicVideoToMusicPost
> = bodyVideoToMusicV1MusicVideoToMusicPostResponse as unknown as core.serialization.Schema<
  BodyVideoToMusicV1MusicVideoToMusicPost.Raw,
  ElevenLabs.music.BodyVideoToMusicV1MusicVideoToMusicPost
>;

export declare namespace BodyVideoToMusicV1MusicVideoToMusicPost {
  export interface Raw {
    videos: core.file.Uploadable[];
    description?: string | null;
    tags?: string[] | null;
    model_id?: MusicModelId.Raw | null;
    add_sfx?: boolean | null;
    separate_tracks?: boolean | null;
    use_audio_as_reference?: boolean | null;
    finetune_id?: string | null;
    finetune_strength?: number | null;
    sign_with_c2pa?: boolean | null;
  }
}
